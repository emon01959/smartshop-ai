import type { DefaultSession } from "next-auth";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    businessId?: string;
    businessName?: string;
    role?: string;
  }
  interface Session {
    user: {
      id: string;
      businessId: string;
      businessName: string;
      role: string;
    } & DefaultSession["user"];
  }
}
declare module "next-auth/jwt" {
  interface JWT {
    businessId?: string;
    businessName?: string;
    role?: string;
  }
}
