'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const inputStyle =
  'h-13 w-full rounded-xl border bg-raised/70 px-4 text-lg text-white outline-none transition-colors focus:border-white focus:ring-3 focus:ring-white/25';

export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(value.trim());

export default function AuthForm({
  values,
  onChange,
  onSubmit,
  loading,
  serverError,
  submitLabel,
  loadingLabel,
  passwordAutoComplete,
}) {
  const [problem, setProblem] = useState(null);
  const [visible, setVisible] = useState(false);
  const message = problem?.text || serverError;

  const update = (event) => {
    setProblem(null);
    onChange({ ...values, [event.target.name]: event.target.value });
  };

  const submit = (event) => {
    event.preventDefault();
    if (loading) return;

    let found = null;
    if (!isEmail(values.email)) {
      found = { field: 'email', text: 'Enter a full email address, like name@example.com.' };
    } else if (!values.password) {
      found = { field: 'password', text: 'Enter a password.' };
    }

    setProblem(found);
    if (found) event.currentTarget.elements[found.field].focus();
    else onSubmit();
  };

  const fieldProps = (field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: update,
    'aria-invalid': problem?.field === field,
    'aria-describedby': message ? 'form-error' : undefined,
  });
  const border = (field) => (problem?.field === field ? 'border-[#ff9db0]' : 'border-white/20');

  return (
    <form onSubmit={submit} noValidate className="mt-9 space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block font-medium">
          Email
        </label>
        <input
          {...fieldProps('email')}
          type="email"
          autoComplete="email"
          className={`${inputStyle} ${border('email')}`}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-2 block font-medium">
          Password
        </label>
        <div className="relative">
          <input
            {...fieldProps('password')}
            type={visible ? 'text' : 'password'}
            autoComplete={passwordAutoComplete}
            className={`${inputStyle} pr-14 ${border('password')}`}
          />
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute right-1 top-1 grid h-11 w-11 cursor-pointer place-items-center rounded-lg text-haze transition-colors hover:text-white"
          >
            {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div role="alert">
        {message && (
          <p id="form-error" className="leading-snug text-[#ff9db0]">
            {message}
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={loading}
        className="h-14 w-full cursor-pointer rounded-full bg-white text-lg font-semibold text-night transition-colors hover:bg-mist/85 aria-disabled:cursor-wait aria-disabled:bg-mist/70"
      >
        {loading ? loadingLabel : submitLabel}
      </button>
    </form>
  );
}
