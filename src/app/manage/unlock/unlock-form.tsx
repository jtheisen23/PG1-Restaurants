"use client";

import { useActionState } from "react";
import { unlockAction, type UnlockState } from "./actions";

export function UnlockForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, pending] = useActionState<UnlockState, FormData>(
    unlockAction,
    {},
  );

  return (
    <form action={formAction} className="mt-8">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <label
        htmlFor="manage-password"
        className="block text-sm font-semibold"
      >
        Password
      </label>
      <input
        id="manage-password"
        name="password"
        type="password"
        required
        autoFocus
        autoComplete="current-password"
        aria-describedby={state.error ? "manage-password-error" : undefined}
        aria-invalid={state.error ? true : undefined}
        className="mt-2 w-full rounded-xl border px-4 py-3 text-base outline-none focus:ring-2"
        style={{
          backgroundColor: "var(--bg)",
          borderColor: state.error ? "var(--danger)" : "var(--line)",
          color: "var(--fg)",
        }}
      />

      {state.error ? (
        <p
          id="manage-password-error"
          role="alert"
          className="mt-3 text-sm font-medium"
          style={{ color: "var(--danger)" }}
        >
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
      >
        {pending ? "Checking…" : "Unlock Management"}
      </button>
    </form>
  );
}
