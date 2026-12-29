import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";
import { statuses } from "./jobStatus";

function Field({ label, optional, children }) {
  return (
    <label className="block">
      <span className="mb-2 block font-medium">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

export default function JobFormModal({ show, editing, form, onChange, canSave, error, saving, onSubmit, onClose }) {
  if (!show) return null;

  const input = (name) => ({
    value: form[name],
    onChange: (event) => onChange(name, event.target.value),
    className: field,
  });

  return (
    <Modal title={editing ? "Edit job" : "Add job"} onClose={onClose} width="max-w-2xl" closeOnBackdrop={false}>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company">
            <input data-autofocus {...input("company")} />
          </Field>
          <Field label="Role">
            <input {...input("role")} />
          </Field>
          <Field label="Location">
            <input {...input("location")} />
          </Field>
          <Field label="Where you found it">
            <input placeholder="LinkedIn, a friend..." {...input("source")} />
          </Field>
          <Field label="Status">
            <select {...input("status")}>
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Salary" optional>
            <input {...input("salary")} />
          </Field>
          <Field label="Applied on" optional>
            <input type="date" {...input("applicationDate")} />
          </Field>
          <Field label="Interview on" optional>
            <input type="date" {...input("interviewDate")} />
          </Field>
        </div>

        <Field label="Notes">
          <textarea rows={3} {...input("notes")} className={`${field} resize-none`} />
        </Field>

        {error && <ErrorNote>{error}</ErrorNote>}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={saving || !canSave} className={primaryButton}>
            {saving ? "Saving..." : "Save job"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
