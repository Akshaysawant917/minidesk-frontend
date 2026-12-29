import PageHeader from "@/components/ui/PageHeader";

export default function WorkLogsHeader({ savedToday }) {
  return (
    <PageHeader
      title="What did you do today?"
      text={savedToday ? "Today is logged. You can still change it." : "One log a day. A few lines is enough."}
    />
  );
}
