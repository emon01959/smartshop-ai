import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, ArrowUpRight, Boxes, ClipboardList, Package, ShoppingBag, Users, Wallet } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

const money = (value: number) => new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(value);

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.businessId) redirect("/login");
  const businessId = session.user.businessId;
  const [orderCount, productCount, customerCount, delivered, pendingCount, latestOrders] = await Promise.all([
    prisma.order.count({ where: { businessId } }),
    prisma.product.count({ where: { businessId, isActive: true } }),
    prisma.customer.count({ where: { businessId } }),
    prisma.order.aggregate({ where: { businessId, status: "DELIVERED" }, _sum: { total: true } }),
    prisma.order.count({ where: { businessId, status: { in: ["NEW", "PENDING", "CONFIRMED", "PROCESSING"] } } }),
    prisma.order.findMany({ where: { businessId }, orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  const metrics = [
    { label: "Delivered revenue", value: money(Number(delivered._sum.total ?? 0)), helper: "Delivered orders", icon: Wallet },
    { label: "Total orders", value: orderCount.toLocaleString(), helper: `${pendingCount} need attention`, icon: ShoppingBag },
    { label: "Products", value: productCount.toLocaleString(), helper: "Active products", icon: Package },
    { label: "Customers", value: customerCount.toLocaleString(), helper: "Customer profiles", icon: Users },
  ];
  return <main className="min-h-screen"><header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4"><Link href="/" className="font-black">SmartShop <span className="text-[#635BFF]">AI</span></Link><div className="text-right"><p className="text-xs font-bold">{session.user.businessName}</p><p className="text-[10px] text-slate-400">{session.user.email}</p></div></header><div className="mx-auto max-w-7xl px-5 py-8"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-[#635BFF]">Workspace overview</p><h1 className="mt-2 text-3xl font-black">Good to see you.</h1><p className="mt-2 text-sm text-slate-500">Here is what is happening in your business.</p></div><Link href="/orders/new" className="btn-primary">Create order <ArrowUpRight size={15} className="ml-2"/></Link></div><section className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4">{metrics.map(({label,value,helper,icon:Icon})=><article key={label} className="card p-4 sm:p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-[#635BFF]"><Icon size={19}/></span><p className="mt-4 text-xs font-semibold text-slate-400">{label}</p><p className="mt-1 text-xl font-black">{value}</p><p className="mt-1 text-[10px] text-slate-400">{helper}</p></article>)}</section><section className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_1fr]"><article className="card p-5"><div className="flex items-center gap-2"><Activity size={17} className="text-[#635BFF]"/><h2 className="text-sm font-extrabold">Recent orders</h2></div>{latestOrders.length===0?<div className="py-12 text-center"><ClipboardList size={26} className="mx-auto text-slate-300"/><p className="mt-3 text-sm font-bold">No orders yet</p><p className="mt-1 text-xs text-slate-400">Your orders will appear here.</p></div>:<div className="mt-4 divide-y divide-slate-100">{latestOrders.map(order=><div key={order.id} className="flex items-center justify-between gap-3 py-3"><div><p className="text-xs font-bold">{order.orderNumber}</p><p className="mt-1 text-[10px] text-slate-400">{order.shippingName ?? "Customer"} · {order.createdAt.toLocaleDateString()}</p></div><div className="text-right"><p className="text-xs font-bold">{money(Number(order.total))}</p><p className="mt-1 text-[10px] text-slate-400">{order.status.replaceAll("_"," ")}</p></div></div>)}</div>}</article><article className="card p-5"><div className="flex items-center gap-2"><Boxes size={17} className="text-[#635BFF]"/><h2 className="text-sm font-extrabold">Quick start</h2></div><div className="mt-4 space-y-3">{[{label:"Add your first product",href:"/products"},{label:"Create your first order",href:"/orders/new"},{label:"Add a customer",href:"/customers"}].map(item=><Link key={item.label} href={item.href} className="flex items-center justify-between rounded-xl border border-slate-100 p-3 text-xs font-semibold hover:border-violet-200 hover:bg-violet-50/50">{item.label}<ArrowUpRight size={14} className="text-[#635BFF]"/></Link>)}</div></article></section></div></main>;
}
