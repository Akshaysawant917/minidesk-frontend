// Work logs come with `day`, the calendar date they belong to ("YYYY-MM-DD").

const pad = (number) => String(number).padStart(2, "0");

export const toDay = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const logDay = (log) => log.day || toDay(new Date(log.date));

// Noon on that day in local time, for showing the weekday, month and so on
export const dayToDate = (day) => new Date(`${day}T12:00:00`);
