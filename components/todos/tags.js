export const tags = [
  { value: "personal", label: "Personal" },
  { value: "freelance", label: "Freelance" },
  { value: "work", label: "Work" },
  { value: "project1", label: "Project1" },
];

export const priorities = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const tagLabel = (value) => tags.find((tag) => tag.value === value)?.label || value;
