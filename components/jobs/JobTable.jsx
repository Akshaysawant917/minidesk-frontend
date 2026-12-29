import JobActions from "./JobActions";
import StatusBadge from "./StatusBadge";
import { showDate } from "./jobStatus";

export default function JobTable({ jobs, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
      <table className="w-full min-w-[60rem] text-left">
        <thead>
          <tr className="border-b border-line text-muted">
            {["Company", "Status", "Location", "Dates", "Salary", "Notes"].map((heading) => (
              <th key={heading} scope="col" className="px-3 py-4 font-medium first:pl-6">
                {heading}
              </th>
            ))}
            <th scope="col" className="py-4 pl-3 pr-4">
              <span className="sr-only">Edit or delete</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const applied = showDate(job.applicationDate);
            const interview = showDate(job.interviewDate);

            return (
              <tr key={job.id} className="border-b border-line align-top transition-colors last:border-0 hover:bg-canvas">
                <th scope="row" className="max-w-60 break-words py-4 pl-6 pr-3 font-normal">
                  <span className="block font-display text-lg font-semibold leading-tight">{job.company}</span>
                  <span className="mt-1 block">{job.role}</span>
                </th>
                <td className="px-3 py-4">
                  <StatusBadge status={job.status} />
                </td>
                <td className="max-w-44 break-words px-3 py-4">
                  {job.location}
                  <span className="mt-1 block text-muted">{job.source}</span>
                </td>
                <td className="whitespace-nowrap px-3 py-4">
                  {applied && <span className="block">Applied {applied}</span>}
                  {interview && <span className="block font-medium">Interview {interview}</span>}
                  {!applied && !interview && <span className="text-muted">None</span>}
                </td>
                <td className="px-3 py-4">{job.salary || <span className="text-muted">Not set</span>}</td>
                <td className="min-w-48 max-w-72 px-3 py-4">
                  <p className="line-clamp-3 break-words text-muted" title={job.notes}>
                    {job.notes}
                  </p>
                </td>
                <td className="py-2.5 pl-3 pr-4">
                  <JobActions job={job} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
