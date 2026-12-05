"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.get("name"), businessName: form.get("businessName"), email: form.get("email"), password: form.get("password") }) });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) { setError(result.error ?? "Registration failed."); return; }
    router.push("/login?registered=1");
  }
  return <main className="grid min-h-screen place-items-center px-5 py-10"><section className="card w-full max-w-md p-7 sm:p-9"><Link href="/" className="flex items-center gap-3 font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#635BFF] text-white"><ShoppingBag size={20}/></span>SmartShop <span className="text-[#635BFF]">AI</span></Link><h1 className="mt-8 text-2xl font-black">Create your workspace</h1><p className="mt-2 text-sm text-slate-500">Start organizing your online business.</p><form onSubmit={submit} className="mt-7 space-y-4"><label className="block text-xs font-bold text-slate-600">Your name<input name="name" required minLength={2} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]"/></label><label className="block text-xs font-bold text-slate-600">Business name<input name="businessName" required minLength={2} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]"/></label><label className="block text-xs font-bold text-slate-600">Email address<input name="email" type="email" required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]"/></label><label className="block text-xs font-bold text-slate-600">Password<input name="password" type="password" required minLength={10} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]" placeholder="At least 10 characters"/></label>{error&&<p role="alert" className="text-xs font-semibold text-rose-600">{error}</p>}<button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy?"Creating workspace…":"Create free workspace"}</button></form><p className="mt-6 text-center text-xs text-slate-500">Already have an account? <Link href="/login" className="font-bold text-[#635BFF]">Sign in</Link></p></section></main>;
}
