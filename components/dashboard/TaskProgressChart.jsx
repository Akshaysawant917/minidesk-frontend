"use client";

import { useState } from "react";
import Panel from "./Panel";

const ranges = [
  ["7d", "7 days"],
  ["30d", "30 days"],
];

// The API returns one count per day, oldest first and ending today.
const withDates = (trend) =>
  trend.map((item, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (trend.length - 1 - index));
    return { count: item.count, date };
  });

const longDate = (date) => date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

export default function TaskProgressChart({ chartRange, setChartRange, trend, chartLoading, failed }) {
  const [hovered, setHovered] = useState(null);
  const days = withDates(trend);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const max = Math.max(...days.map((day) => day.count), 1);
  const month = days.length > 7;

  const axisLabel = (day, index) => {
    if (!month) return day.date.toLocaleDateString("en-US", { weekday: "short" });
    return (days.length - 1 - index) % 7 === 0
      ? day.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
      : "";
  };

  return (
    <Panel
      title="Tasks finished"
      action={
        <div role="group" aria-label="Time range" className="flex shrink-0 rounded-full bg-subtle p-1">
          {ranges.map(([range, label]) => (
            <button
              key={range}
              type="button"
              aria-pressed={chartRange === range}
              onClick={() => setChartRange(range)}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 font-medium transition-colors sm:px-4 ${
                chartRange === range ? "bg-fg text-surface" : "text-muted hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      {chartLoading ? (
        <div className="h-80 animate-pulse rounded-2xl bg-subtle motion-reduce:animate-none" />
      ) : failed ? (
        <p className="flex h-80 items-center justify-center rounded-2xl bg-subtle px-6 text-center text-muted">
          Couldn’t load this chart. Refresh the page to try again.
        </p>
      ) : (
        <div className="flex h-80 flex-col">
          <p aria-hidden="true" className="flex items-baseline gap-2.5">
            <span className="font-display text-5xl font-semibold tracking-[-0.03em]">
              {hovered === null ? total : days[hovered]?.count}
            </span>
            <span className="text-muted">
              {hovered === null ? `in the last ${days.length} days` : days[hovered] && longDate(days[hovered].date)}
            </span>
          </p>

          <div
            aria-hidden="true"
            className="mt-5 flex min-h-0 flex-1 border-b border-line"
            onPointerLeave={() => setHovered(null)}
          >
            {days.map((day, index) => (
              <div
                key={index}
                onPointerEnter={() => setHovered(index)}
                className="flex flex-1 items-end justify-center px-px"
              >
                <div
                  className={`w-full rounded-t transition-opacity ${day.count ? "bg-fg" : "bg-line"} ${month ? "max-w-4" : "max-w-12"} ${
                    hovered !== null && hovered !== index ? "opacity-35" : ""
                  }`}
                  style={{ height: day.count ? `${(day.count / max) * 100}%` : "2px" }}
                />
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="mt-2 flex text-sm text-muted">
            {days.map((day, index) => (
              <span key={index} className="flex h-5 flex-1 justify-center whitespace-nowrap">
                <span className={month ? "w-0 overflow-visible [direction:rtl]" : ""}>{axisLabel(day, index)}</span>
              </span>
            ))}
          </div>

          <table className="sr-only">
            <caption>Tasks finished per day</caption>
            <tbody>
              {days.map((day, index) => (
                <tr key={index}>
                  <th scope="row">{longDate(day.date)}</th>
                  <td>{day.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
