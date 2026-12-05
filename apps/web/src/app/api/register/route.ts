import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validators";

function makeSlug(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 48) || "my-store";
}

export async function POST(request: Request) {
  try {
    const parsed = registerSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid information." }, { status: 400 });
    const email = parsed.data.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    const passwordHash = await hash(parsed.data.password, 12);
    const baseSlug = makeSlug(parsed.data.businessName);
    const business = await prisma.$transaction(async (tx) => {
      let slug = baseSlug;
      let suffix = 1;
      while (await tx.business.findUnique({ where: { slug }, select: { id: true } })) {
        suffix += 1;
        slug = `${baseSlug}-${suffix}`;
      }
      const user = await tx.user.create({ data: { name: parsed.data.name, email, passwordHash } });
      const createdBusiness = await tx.business.create({ data: { name: parsed.data.businessName, slug } });
      await tx.businessMember.create({ data: { userId: user.id, businessId: createdBusiness.id, role: "OWNER" } });
      await tx.subscription.create({ data: { businessId: createdBusiness.id, planCode: "FREE", status: "TRIALING", monthlyOrderLimit: 50 } });
      await tx.store.create({ data: { businessId: createdBusiness.id, name: "Main Store", channel: "MANUAL" } });
      return createdBusiness;
    });
    return NextResponse.json({ success: true, businessId: business.id }, { status: 201 });
  } catch (error) {
    console.error("Registration failed", error);
    return NextResponse.json({ error: "Unable to create your workspace right now." }, { status: 500 });
  }
}
