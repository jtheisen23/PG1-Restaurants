import { signOut } from "@/auth";

export function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button
        type="submit"
        className="rounded-full border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-70"
        style={{ borderColor: "var(--line)", color: "var(--fg)" }}
      >
        Sign out
      </button>
    </form>
  );
}
