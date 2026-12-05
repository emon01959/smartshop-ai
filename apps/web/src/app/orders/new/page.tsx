import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ArrowLeft, ClipboardList } from "lucide-react";

export default async function NewOrderPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return <main className="min-h-screen px-5 py-10"><div className="mx-auto max-w-2xl"><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16}/> Back to dashboard</Link><section className="card mt-8 p-8 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-50 text-[#635BFF]"><ClipboardList size={24}/></div><h1 className="mt-4 text-2xl font-black">Create an order</h1><p className="mt-2 text-sm text-slate-500">The order form and transaction-safe inventory workflow are scheduled for the next build phase.</p><Link href="/dashboard" className="btn-primary mt-6">Return to dashboard</Link></section></div></main>;
}
