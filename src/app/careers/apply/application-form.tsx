"use client";

import { useState } from "react";
import { applicationPositions, brands, company } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "ok" }
  | { kind: "error"; message: string }
  | { kind: "unconfigured" };

const inputClass =
  "w-full rounded-lg border px-3.5 py-2.5 text-base outline-none transition-colors";
const inputStyle = {
  backgroundColor: "var(--bg-elev)",
  borderColor: "var(--line)",
  color: "var(--fg)",
};

function Field({
  label,
  name,
  type = "text",
  required,
  children,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  children?: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium">
        {label}
        {required ? (
          <span style={{ color: "var(--accent)" }} aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      {hint ? <p className="mt-1 text-xs muted">{hint}</p> : null}
      <div className="mt-2">
        {children ?? (
          <input
            id={name}
            name={name}
            type={type}
            required={required}
            autoComplete={
              name === "firstName"
                ? "given-name"
                : name === "lastName"
                  ? "family-name"
                  : name === "email"
                    ? "email"
                    : name === "phone"
                      ? "tel"
                      : "off"
            }
            className={inputClass}
            style={inputStyle}
          />
        )}
      </div>
    </div>
  );
}

export function ApplicationForm({ defaultBrand }: { defaultBrand?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ kind: "submitting" });

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.status === 503) {
        setStatus({ kind: "unconfigured" });
        return;
      }
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setStatus({
          kind: "error",
          message: body?.error ?? "Something went wrong. Please try again.",
        });
        return;
      }
      setStatus({ kind: "ok" });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the server. Check your connection and try again.",
      });
    }
  }

  if (status.kind === "ok") {
    return (
      <div
        className="rounded-2xl border p-8"
        style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--line)" }}
        role="status"
      >
        <h2 className="display text-2xl">Application received.</h2>
        <p className="mt-3 text-base leading-relaxed muted">
          Thanks for applying. Someone from the hiring team will follow up at the
          contact details you gave us.
        </p>
      </div>
    );
  }

  if (status.kind === "unconfigured") {
    return (
      <div
        className="rounded-2xl border p-8"
        style={{ backgroundColor: "var(--bg-elev)", borderColor: "var(--accent)" }}
        role="alert"
      >
        <h2 className="display text-2xl">Online applications aren&rsquo;t live yet.</h2>
        <p className="mt-3 text-base leading-relaxed muted">
          This form isn&rsquo;t connected to the hiring inbox yet, so nothing was sent
          and your details were not saved. Please contact the hiring team directly:
        </p>
        <div className="mt-5 space-y-1.5 text-base font-semibold">
          <p>
            <a href={`tel:${company.phoneHref}`} style={{ color: "var(--accent)" }}>
              {company.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${company.hrEmail}`} style={{ color: "var(--accent)" }}>
              {company.hrEmail}
            </a>
          </p>
        </div>
      </div>
    );
  }

  const busy = status.kind === "submitting";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" name="firstName" required />
        <Field label="Last name" name="lastName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Position" name="position" required>
          <select id="position" name="position" required className={inputClass} style={inputStyle}>
            <option value="">Select a position…</option>
            {applicationPositions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Brand" name="brand" required>
          <select
            id="brand"
            name="brand"
            required
            defaultValue={defaultBrand ?? ""}
            className={inputClass}
            style={inputStyle}
          >
            <option value="">Select a brand…</option>
            {brands.map((b) => (
              <option key={b.slug} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Available start date" name="startDate" type="date" required />
        <Field
          label="Desired location"
          name="location"
          required
          hint="City or store you'd like to work at"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="How'd you hear about us?" name="source" />
        <Field label="Who referred you?" name="referredBy" />
      </div>

      <Field label="Former employers" name="formerEmployers" hint="If applicable">
        <textarea
          id="formerEmployers"
          name="formerEmployers"
          rows={3}
          placeholder="Company — dates — position"
          className={inputClass}
          style={inputStyle}
        />
      </Field>

      <Field label="Tell us something about yourself" name="about">
        <textarea
          id="about"
          name="about"
          rows={5}
          className={inputClass}
          style={inputStyle}
        />
      </Field>

      {status.kind === "error" ? (
        <p className="text-sm font-medium" style={{ color: "var(--accent)" }} role="alert">
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
      >
        {busy ? "Submitting…" : "Submit application"}
      </button>

      <p className="text-xs leading-relaxed muted">
        PG1 Restaurants is an equal opportunity employer. We only use the information
        you provide here to consider you for employment.
      </p>
    </form>
  );
}
