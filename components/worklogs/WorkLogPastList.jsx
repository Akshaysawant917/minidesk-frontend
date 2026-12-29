import LoadMore from "@/components/ui/LoadMore";

export default function WorkLogPastList({
  pastLogs,
  renderLogContent,
  formatDate,
  getDateNumber,
  hasMore,
  loadingMore,
  loadMoreLogs,
}) {
  return (
    <section>
      <h2 className="mb-2 mt-10 font-display text-3xl font-semibold tracking-[-0.02em]">Earlier days</h2>

      <ol>
        {pastLogs.map((log) => (
          <li key={log.id} className="flex gap-5 border-b border-line py-6 sm:gap-10">
            <span
              aria-hidden="true"
              className="w-12 shrink-0 font-display text-4xl font-semibold leading-none tracking-[-0.03em] sm:w-20 sm:text-6xl"
            >
              {getDateNumber(log.date)}
            </span>
            <div className="min-w-0 max-w-3xl flex-1">
              <h3 className="mb-2 font-semibold">{formatDate(log.date)}</h3>
              {renderLogContent(log.content)}
            </div>
          </li>
        ))}
      </ol>

      {hasMore && (
        <div className="pt-6">
          <LoadMore loading={loadingMore} onClick={loadMoreLogs}>
            Show earlier logs
          </LoadMore>
        </div>
      )}
    </section>
  );
}
