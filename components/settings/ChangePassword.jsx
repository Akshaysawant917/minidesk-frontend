"use client";

import { useState } from "react";
import { changePassword } from "@/api/auth.api";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton } from "@/components/ui/styles";

const empty = { currentPassword: "", newPassword: "" };
const MIN_LENGTH = 8;

export default function ChangePassword({ email }) {
  const [values, setValues] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }));
    setSaved(false);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      await changePassword(values.currentPassword, values.newPassword);
      setValues(empty);
      setSaved(true);
    } catch (err) {
      setError(err?.response?.data?.error || "Couldn’t change your password. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm space-y-4">
      {/* Lets password managers know which account this is */}
      <input type="text" name="username" autoComplete="username" value={email} readOnly hidden />
      <label className="block">
        <span className="mb-2 block font-medium">Current password</span>
        <input
          type="password"
          name="currentPassword"
          autoComplete="current-password"
          value={values.currentPassword}
          onChange={handleChange}
          className={field}
        />
      </label>
      <label className="block">
        <span className="mb-2 block font-medium">New password</span>
        <input
          type="password"
          name="newPassword"
          autoComplete="new-password"
          aria-describedby="password-hint"
          value={values.newPassword}
          onChange={handleChange}
          className={field}
        />
        <span id="password-hint" className="mt-1.5 block text-muted">
          At least {MIN_LENGTH} characters
        </span>
      </label>

      {error && <ErrorNote>{error}</ErrorNote>}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={saving || !values.currentPassword || values.newPassword.length < MIN_LENGTH}
          className={primaryButton}
        >
          {saving ? "Saving..." : "Change password"}
        </button>
        <p role="status" className="text-muted">
          {saved && "Password changed"}
        </p>
      </div>
    </form>
  );
}
