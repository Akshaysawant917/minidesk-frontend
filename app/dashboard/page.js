"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getDashboardCharts, getDashboardSummary } from "@/api/dashboard.api";
import AskMiniDeskCard from "@/components/dashboard/AskMiniDeskCard";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import NotesPanel from "@/components/dashboard/NotesPanel";
import PendingByTagChart from "@/components/dashboard/PendingByTagChart";
import StatCard from "@/components/dashboard/StatCard";
import TaskProgressChart from "@/components/dashboard/TaskProgressChart";
import TaskSummaryPanel from "@/components/dashboard/TaskSummaryPanel";
import WorkLogsPanel from "@/components/dashboard/WorkLogsPanel";

function Placeholder({ className }) {
  return <div className={`animate-pulse rounded-3xl bg-line motion-reduce:animate-none ${className}`} />;
}

export default function DashboardPage() {
  const router = useRouter();
  const [question, setQuestion] = useState("");

  const [summary, setSummary] = useState(null);
  const [summaryFailed, setSummaryFailed] = useState(false);

  const [chartRange, setChartRange] = useState("7d");
  const [charts, setCharts] = useState({ trend: [], pendingByTag: [] });
  const [chartLoading, setChartLoading] = useState(true);
  const [chartsFailed, setChartsFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    getDashboardSummary()
      .then((data) => !ignore && setSummary(data))
      .catch(() => !ignore && setSummaryFailed(true));

    return () => {
      ignore = true;
    };
  }, [attempt]);

  useEffect(() => {
    // Skips a slow answer for a range the user has already switched away from
    let ignore = false;
    setChartLoading(true);
    setChartsFailed(false);

    getDashboardCharts(chartRange)
      .then((data) => !ignore && setCharts({ trend: data.trend || [], pendingByTag: data.pendingByTag || [] }))
      .catch(() => !ignore && setChartsFailed(true))
      .finally(() => !ignore && setChartLoading(false));

    return () => {
      ignore = true;
    };
  }, [chartRange, attempt]);

  const ask = useCallback(
    (text) => {
      const trimmed = text.trim();
      router.push(trimmed ? `/dashboard/ai?message=${encodeURIComponent(trimmed)}` : "/dashboard/ai");
    },
    [router]
  );

  const retry = () => {
    setSummaryFailed(false);
    setAttempt((value) => value + 1);
  };

  const chartProps = { chartLoading, failed: chartsFailed };

  return (
    <div className="mx-auto max-w-7xl space-y-4 sm:space-y-5">
      <DashboardHeader />

      {summaryFailed ? (
        <div role="alert" className="rounded-3xl border border-line bg-surface p-8 sm:p-12">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em]">Couldn’t load your desk</h2>
          <p className="mt-2 max-w-lg text-lg text-muted">
            The server didn’t answer. Check that the server and database are running, then try
            again.
          </p>
          <button
            type="button"
            onClick={retry}
            className="mt-6 cursor-pointer rounded-full bg-fg px-6 py-3 font-medium text-surface hover:opacity-85"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:gap-5 xl:grid-cols-[1.7fr_1fr]">
            <AskMiniDeskCard value={question} onChange={setQuestion} onAsk={ask} />

            {summary ? (
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <div className="col-span-2 grid">
                  <StatCard
                    href="/dashboard/todos"
                    value={summary.todos.todayCount}
                    label="High priority"
                    note={summary.todos.todayCount === 0 ? "All clear" : "Still open"}
                    highlighted
                  />
                </div>
                <StatCard href="/dashboard/notes" value={summary.notes.count} label="Notes" note="Saved so far" />
                <StatCard
                  href="/dashboard/worklogs"
                  value={summary.workLogs.count}
                  label="Days logged"
                  note={summary.workLogs.count === 0 ? "Bro, are you even working? 😬" : "This month"}
                />
              </div>
            ) : (
              <Placeholder className="h-80" />
            )}
          </div>

          <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-2 lg:items-stretch">
            {summary ? (
              <TaskSummaryPanel items={summary.todos.todayItems || []} count={summary.todos.todayCount} />
            ) : (
              <Placeholder className="h-96" />
            )}
            <TaskProgressChart
              chartRange={chartRange}
              setChartRange={setChartRange}
              trend={charts.trend}
              {...chartProps}
            />
          </div>

          <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {summary ? (
              <>
                <NotesPanel items={summary.notes.latest || []} />
                <WorkLogsPanel items={summary.workLogs.latest || []} />
              </>
            ) : (
              <>
                <Placeholder className="h-80" />
                <Placeholder className="h-80" />
              </>
            )}
            <PendingByTagChart pendingByTag={charts.pendingByTag} {...chartProps} />
          </div>
        </>
      )}
    </div>
  );
}
