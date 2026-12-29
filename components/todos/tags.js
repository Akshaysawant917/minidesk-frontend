// Always offered. Tags the user makes are added to these.
export const starterTags = ["personal", "freelance", "work", "project1"];

export const MAX_TAG_LENGTH = 30;

export const priorities = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

// Tags are saved in lowercase
export const tagLabel = (tag) => tag.charAt(0).toUpperCase() + tag.slice(1);
