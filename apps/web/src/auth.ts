import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Email and password",
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const parsed = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(credentials);
        if (!parsed.success) return null;
        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
          include: { memberships: { where: { isActive: true }, orderBy: { createdAt: "asc" }, take: 1, include: { business: true } } },
        });
        if (!user || !(await compare(parsed.data.password, user.passwordHash))) return null;
        const membership = user.memberships[0];
        if (!membership) return null;
        return { id: user.id, name: user.name, email: user.email, businessId: membership.businessId, businessName: membership.business.name, role: membership.role };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const extended = user as typeof user & { businessId?: string; businessName?: string; role?: string };
        token.businessId = extended.businessId;
        token.businessName = extended.businessName;
        token.role = extended.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.businessId = String(token.businessId ?? "");
        session.user.businessName = String(token.businessName ?? "");
        session.user.role = String(token.role ?? "");
      }
      return session;
    },
  },
});
