import type { Metadata } from "next";
import { signIn, allowedDomains } from "@/auth";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Staff sign in",
  robots: { index: false, follow: false },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const { callbackUrl, error } = await searchParams;

  return (
    <Container>
      <div className="mx-auto max-w-md py-24 sm:py-32">
        <p className="mb-3 text-xs font-semibold tracking-[0.18em] uppercase muted">
          PG1 Staff
        </p>
        <h1 className="display text-4xl">Sign in</h1>
        <p className="mt-4 text-base leading-relaxed muted">
          The crew and management areas are for PG1 staff. Sign in with your
          company Google account.
        </p>

        {error ? (
          <p
            className="mt-6 rounded-xl border p-4 text-sm leading-relaxed"
            style={{ borderColor: "var(--accent)", color: "var(--fg)" }}
            role="alert"
          >
            That account can&rsquo;t access the intranet. Use your{" "}
            {allowedDomains.map((d) => `@${d}`).join(" or ")} account — personal
            Gmail addresses won&rsquo;t work. If you think this is wrong, contact{" "}
            <a href="mailto:hr@pg1restaurants.com" style={{ color: "var(--accent)" }}>
              hr@pg1restaurants.com
            </a>
            .
          </p>
        ) : null}

        <form
          className="mt-8"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: callbackUrl ?? "/crew" });
          }}
        >
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
          >
            Continue with Google
          </button>
        </form>

        <p className="mt-6 text-xs leading-relaxed muted">
          Access is limited to {allowedDomains.map((d) => `@${d}`).join(", ")}{" "}
          accounts.
        </p>
      </div>
    </Container>
  );
}
