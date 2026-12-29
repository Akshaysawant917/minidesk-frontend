"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { createJob, getJobs, updateJob, deleteJob } from "@/api/jobs.api";
import EmptyJobsState from "@/components/jobs/EmptyJobsState";
import JobCardList from "@/components/jobs/JobCardList";
import JobFormModal from "@/components/jobs/JobFormModal";
import JobTable from "@/components/jobs/JobTable";
import { hasDate } from "@/components/jobs/jobStatus";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import ErrorNote from "@/components/ui/ErrorNote";
import LoadMore from "@/components/ui/LoadMore";
import PageHeader from "@/components/ui/PageHeader";
import PageLoading from "@/components/ui/PageLoading";
import { pill, primaryButton } from "@/components/ui/styles";

const emptyForm = {
  company: "",
  role: "",
  location: "",
  source: "",
  status: "applied",
  notes: "",
  salary: "",
  applicationDate: "",
  interviewDate: "",
};
const required = ["company", "role", "location", "source", "status", "notes"];
const dateFields = ["applicationDate", "interviewDate"];

// An empty date is left out, because the server turns an empty one into 1970.
// It is only sent when the user cleared a date that was there before.
const toRequest = (form, original) => {
  const job = { ...form };
  dateFields.forEach((name) => {
    if (job[name]) return;
    if (hasDate(original?.[name])) job[name] = null;
    else delete job[name];
  });
  return job;
};

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [deletingJob, setDeletingJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState("table"); // 'table' or 'cards'

  const loadJobs = async () => {
    setLoadFailed(false);
    try {
      const data = await getJobs({ limit: 10 });
      setJobs(data.items || []);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const loadMore = async () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setError("");
    try {
      const data = await getJobs({ limit: 10, cursor });
      setJobs((prev) => [...prev, ...(data.items || [])]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setError("Couldn’t load more jobs. Try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditing(null);
    setError("");
    setShowModal(false);
  };

  const startAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const startEdit = (job) => {
    setError("");
    setEditing(job);
    setForm({
      ...Object.fromEntries(Object.keys(emptyForm).map((name) => [name, job[name] || emptyForm[name]])),
      ...Object.fromEntries(dateFields.map((name) => [name, hasDate(job[name]) ? job[name].slice(0, 10) : ""])),
    });
    setShowModal(true);
  };

  const canSave = required.every((name) => form[name].trim());

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSave) return;

    setSaving(true);
    setError("");

    try {
      if (editing) {
        const updated = await updateJob(editing.id, toRequest(form, editing));
        setJobs((prev) => prev.map((job) => (job.id === editing.id ? updated : job)));
      } else {
        const job = await createJob(toRequest(form));
        setJobs((prev) => [job, ...prev]);
      }
      resetForm();
    } catch {
      setError("Couldn’t save the job. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    try {
      await deleteJob(deletingJob.id);
      setJobs((prev) => prev.filter((job) => job.id !== deletingJob.id));
    } catch {
      setError("Couldn’t delete the job. Try again.");
    }
  };

  if (loading) return <PageLoading label="Loading your jobs" />;

  const listProps = { jobs, onEdit: startEdit, onDelete: setDeletingJob };

  return (
    <div className="space-y-6">
      <PageHeader title="Your applications" text="Where you applied and how it’s going.">
        <button type="button" onClick={startAdd} className={primaryButton}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add job
        </button>
      </PageHeader>

      <JobFormModal
        show={showModal}
        editing={editing}
        form={form}
        onChange={(name, value) => setForm((prev) => ({ ...prev, [name]: value }))}
        canSave={canSave}
        error={error}
        saving={saving}
        onSubmit={handleSubmit}
        onClose={resetForm}
      />

      {error && !showModal && <ErrorNote>{error}</ErrorNote>}

      {loadFailed ? (
        <ErrorNote onRetry={loadJobs}>Couldn’t load your jobs.</ErrorNote>
      ) : jobs.length === 0 ? (
        <EmptyJobsState onAddJob={startAdd} />
      ) : (
        <>
          <div role="group" aria-label="Show jobs as" className="hidden gap-2 md:flex">
            {[
              ["table", "Table"],
              ["cards", "Cards"],
            ].map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                aria-pressed={viewMode === mode}
                onClick={() => setViewMode(mode)}
                className={pill(viewMode === mode)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* A wide table is hard to use on a phone, so phones always get cards */}
          {viewMode === "table" && (
            <div className="hidden md:block">
              <JobTable {...listProps} />
            </div>
          )}
          <div className={viewMode === "table" ? "md:hidden" : ""}>
            <JobCardList {...listProps} />
          </div>
        </>
      )}

      {hasMore && !loadFailed && (
        <LoadMore loading={loadingMore} onClick={loadMore}>
          Show more jobs
        </LoadMore>
      )}

      {deletingJob && (
        <ConfirmDelete
          title="Delete this job?"
          name={`${deletingJob.role} at ${deletingJob.company}`}
          onDelete={handleDelete}
          onClose={() => setDeletingJob(null)}
        />
      )}
    </div>
  );
}
