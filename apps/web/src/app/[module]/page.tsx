import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ArrowLeft, Construction, ShoppingBag } from "lucide-react";

const labels: Record<string, string> = {
  orders: "Order management", products: "Product catalogue", inventory: "Inventory management",
  customers: "Customer CRM", couriers: "Courier management", payments: "Payments & expenses",
  analytics: "Business analytics", "ai-assistant": "SmartShop AI Assistant", marketing: "Marketing campaigns",
  integrations: "Integrations", billing: "Plan & billing", settings: "Workspace settings",
};

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const { module } = await params;
  const title = labels[module] ?? "Workspace module";
  return <main className="min-h-screen px-5 py-10"><div className="mx-auto max-w-2xl"><Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"><ArrowLeft size={16}/> Back to dashboard</Link><section className="card mt-8 p-8 text-center sm:p-12"><div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-violet-50 text-[#635BFF]"><Construction size={24}/></div><p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#635BFF]">Development foundation</p><h1 className="mt-2 text-2xl font-black">{title}</h1><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">This module is on the product roadmap. Its data model and workspace foundation are being prepared; full workflows will be delivered in subsequent phases.</p><Link href="/dashboard" className="btn-primary mt-6"><ShoppingBag size={15} className="mr-2"/> Return to overview</Link></section></div></main>;
}
