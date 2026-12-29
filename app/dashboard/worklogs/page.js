"use client";

import { useEffect, useState, useRef } from "react";
import {
  getWorkLogs,
  createWorkLog,
  updateWorkLog,
} from "@/api/worklogs.api";
import WorkLogsHeader from "@/components/worklogs/WorkLogsHeader";
import WorkLogEditor from "@/components/worklogs/WorkLogEditor";
import WorkLogEmptyState from "@/components/worklogs/WorkLogEmptyState";
import WorkLogPastList from "@/components/worklogs/WorkLogPastList";
import ErrorNote from "@/components/ui/ErrorNote";
import PageLoading from "@/components/ui/PageLoading";

export default function WorkLogsPage() {
  const [logs, setLogs] = useState([]);
  const [content, setContent] = useState("");
  const [todayLogId, setTodayLogId] = useState(null);

  const textareaRef = useRef(null);

  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);

  /* ---------- Utils ---------- */

  const isToday = (date) => {
    const d = new Date(date);
    const today = new Date();
    return (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (isToday(dateStr)) {
      return "Today";
    } else if (
      date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear()
    ) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  const getDateNumber = (dateStr) => {
    return new Date(dateStr).getDate();
  };

  /* ---------- Editor Helpers (bullet list behavior) ---------- */

  const renderLogContent = (text) => {
    if (!text) return null;
    const lines = text.split(/\r?\n/).map((l) => l.trim());
    const hasBullets = lines.some((l) => l.startsWith("-"));

    if (hasBullets) {
      return (
        <ul className="list-disc space-y-1.5 pl-5 marker:text-muted">
          {lines
            .filter((l) => l.length > 0)
            .map((l, i) => (
              <li key={i} className="break-words">
                {l.replace(/^-+\s*/, "")}
              </li>
            ))}
        </ul>
      );
    }

    return (
      <p className="whitespace-pre-wrap break-words leading-relaxed">
        {text}
      </p>
    );
  };

  const handleEditorFocus = (e) => {
    // ensure initial bullet exists when editor is empty
    if (!content || !content.replace(/[\-\s\r\n]+/g, "").trim()) {
      setContent("- ");

      // place caret at end after React updates
      setTimeout(() => {
        const el = textareaRef.current || (e && e.target);
        if (el) {
          el.focus();
          const pos = el.value.length;
          el.selectionStart = el.selectionEnd = pos;
        }
      }, 0);
    }
  };

  const handleEditorKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const el = textareaRef.current || e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;

      const insert = "\n- ";
      const newValue = content.slice(0, start) + insert + content.slice(end);
      setContent(newValue);

      // move caret after the inserted bullet
      setTimeout(() => {
        try {
          const target = textareaRef.current || el;
          target.selectionStart = target.selectionEnd = start + insert.length;
          target.focus();
        } catch (err) {}
      }, 0);
    }
  };

  /* ---------- Initial Load ---------- */

  const loadLogs = async () => {
    setLoadFailed(false);
    try {
      const data = await getWorkLogs();
      const items = data.items || [];

      setLogs(items);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);

      // detect today's log from first page
      const todayLog = items.find((log) => isToday(log.date));
      if (todayLog) {
        setTodayLogId(todayLog.id);
        setContent(todayLog.content);
      } else {
        setTodayLogId(null);
        setContent("- ");
      }
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  /* ---------- Load More ---------- */

  const loadMoreLogs = async () => {
    if (!hasMore || loadingMore) return;

    setLoadingMore(true);
    setError("");

    try {
      const data = await getWorkLogs(cursor);
      setLogs((prev) => [...prev, ...(data.items || [])]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setError("Couldn’t load earlier logs. Try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  /* ---------- Save Today Log ---------- */

  const handleSave = async () => {
    // don't save if there's no meaningful text (only bullets/spaces)
    if (!content.replace(/[-\s\r\n]+/g, "").trim()) return;

    setSaving(true);
    setError("");

    try {
      let updated;

      if (todayLogId) {
        updated = await updateWorkLog(todayLogId, content);
      } else {
        updated = await createWorkLog(content);
      }

      // Optimistic update for today log
      setLogs((prev) => {
        const others = prev.filter((l) => !isToday(l.date));
        return [updated, ...others];
      });

      setTodayLogId(updated.id);
    } catch (err) {
      if (err?.response?.status === 409) {
        setError("Today is already logged. Refresh the page to edit it.");
      } else {
        setError("Couldn’t save today’s log. Try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  /* ---------- Render ---------- */

  if (loading) return <PageLoading label="Loading your work logs" />;

  const pastLogs = logs.filter((log) => !isToday(log.date));
  const todayLog = logs.find((log) => log.id === todayLogId);

  return (
    <div className="space-y-6">
      <WorkLogsHeader savedToday={Boolean(todayLogId)} />

      {/* The editor stays hidden if loading failed, so today's saved log can't be missed */}
      {loadFailed ? (
        <ErrorNote onRetry={loadLogs}>Couldn’t load your work logs.</ErrorNote>
      ) : (
        <>
          <WorkLogEditor
            content={content}
            setContent={setContent}
            handleEditorKeyDown={handleEditorKeyDown}
            handleEditorFocus={handleEditorFocus}
            textareaRef={textareaRef}
            handleSave={handleSave}
            saving={saving}
            todayLogId={todayLogId}
            hasChanges={content !== todayLog?.content}
            error={error}
          />

          {pastLogs.length === 0 ? (
            <WorkLogEmptyState />
          ) : (
            <WorkLogPastList
              pastLogs={pastLogs}
              renderLogContent={renderLogContent}
              formatDate={formatDate}
              getDateNumber={getDateNumber}
              hasMore={hasMore}
              loadingMore={loadingMore}
              loadMoreLogs={loadMoreLogs}
            />
          )}
        </>
      )}
    </div>
  );
}
