import { Plus } from "lucide-react";
import { accentButton } from "@/components/ui/styles";
import { priorities, tags } from "./tags";

function Choices({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="flex flex-wrap items-center gap-1.5">
      <legend className="float-left mr-2 text-haze">{legend}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="cursor-pointer rounded-full border border-white/20 px-3.5 py-1.5 text-mist transition-colors hover:border-white has-checked:border-mist has-checked:bg-mist has-checked:font-medium has-checked:text-night has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

export default function TodoForm({ text, setText, tag, setTag, status, setStatus, handleCreate, creating }) {
  return (
    <form onSubmit={handleCreate} className="rounded-3xl bg-night p-5 text-mist sm:p-7 dark:border dark:border-line">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="new-task" className="sr-only">
          New task
        </label>
        <input
          id="new-task"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(event) => setText(event.target.value)}
          autoComplete="off"
          autoFocus
          className="min-w-0 flex-1 border-b-2 border-white/25 bg-transparent py-2 font-display text-2xl text-white outline-none transition-colors placeholder:text-haze focus:border-white sm:text-3xl"
        />
        <button type="submit" disabled={creating || !text.trim()} className={accentButton}>
          <Plus className="h-5 w-5" aria-hidden="true" />
          {creating ? "Adding..." : "Add task"}
        </button>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        <Choices legend="Priority" name="priority" options={priorities} value={status} onChange={setStatus} />
        <Choices legend="Tag" name="tag" options={tags} value={tag} onChange={setTag} />
      </div>
    </form>
  );
}
