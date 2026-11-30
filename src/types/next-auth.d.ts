import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: { isManager?: boolean } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    isManager?: boolean;
  }
}
