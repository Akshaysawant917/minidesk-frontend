import JobActions from "./JobActions";
import StatusBadge from "./StatusBadge";
import { showDate } from "./jobStatus";

export default function JobCardList({ jobs, onEdit, onDelete }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {jobs.map((job) => {
        const details = [
          ["Location", job.location],
          ["Found on", job.source],
          ["Salary", job.salary],
          ["Applied", showDate(job.applicationDate)],
          ["Interview", showDate(job.interviewDate)],
        ].filter(([, value]) => value);

        return (
          <li key={job.id} className="flex flex-col rounded-3xl border border-line bg-surface p-5 sm:p-6">
            <div className="-mr-2 flex items-center justify-between gap-2">
              <StatusBadge status={job.status} />
              <JobActions job={job} onEdit={onEdit} onDelete={onDelete} />
            </div>
            <h2 className="mt-4 break-words font-display text-2xl font-semibold leading-tight">{job.company}</h2>
            <p className="mt-1 break-words text-lg">{job.role}</p>
            <dl className="mt-5 space-y-1.5">
              {details.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-5">
                  <dt className="shrink-0 text-muted">{label}</dt>
                  <dd className="min-w-0 break-words text-right">{value}</dd>
                </div>
              ))}
            </dl>
            {job.notes && (
              <p className="mt-5 whitespace-pre-line break-words border-t border-line pt-4 text-muted">{job.notes}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
