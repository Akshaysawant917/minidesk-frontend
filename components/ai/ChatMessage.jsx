import { Sparkles } from "lucide-react";

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");

const formatMarkdownLikeText = (content) => {
  let safe = escapeHtml(content || "");

  safe = safe
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>");

  const lines = safe.split(/\n+/).filter(Boolean);
  let html = "";
  let listOpen = false;

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (/^[-*]\s+/.test(trimmed)) {
      if (!listOpen) {
        html += "<ul class=\"list-disc pl-5\">";
        listOpen = true;
      }

      html += `<li>${trimmed.replace(/^[-*]\s+/, "")}</li>`;
      return;
    }

    if (listOpen) {
      html += "</ul>";
      listOpen = false;
    }

    html += `<p>${trimmed}</p>`;
  });

  if (listOpen) {
    html += "</ul>";
  }

  return html || "<p></p>";
};

export default function ChatMessage({ message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-md bg-fg px-5 py-3.5 text-lg leading-7 text-surface">
          {message.content}
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
          message.failed ? "bg-subtle text-muted" : "bg-fg text-surface"
        }`}
      >
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      {message.failed ? (
        <p className="min-w-0 break-words pt-1.5 text-lg leading-7 text-red-700 dark:text-red-400">{message.content}</p>
      ) : (
        <div
          className="min-w-0 flex-1 space-y-3 break-words pt-1.5 text-lg leading-8 [&_code]:rounded-md [&_code]:bg-subtle [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-base [&_em]:italic [&_li]:mb-1.5 [&_li]:marker:text-muted [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{ __html: formatMarkdownLikeText(message.content) }}
        />
      )}
    </div>
  );
}
