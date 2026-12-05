"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Mail, ShoppingBag } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const data = new FormData(event.currentTarget);
    const result = await signIn("credentials", { email: data.get("email"), password: data.get("password"), redirect: false });
    setBusy(false);
    if (result?.error) setError("Email or password is incorrect.");
    else router.push("/dashboard");
  }
  return <main className="grid min-h-screen place-items-center px-5 py-10"><section className="card w-full max-w-md p-7 sm:p-9"><Link href="/" className="flex items-center gap-3 font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#635BFF] text-white"><ShoppingBag size={20}/></span>SmartShop <span className="text-[#635BFF]">AI</span></Link><h1 className="mt-8 text-2xl font-black">Welcome back</h1><p className="mt-2 text-sm text-slate-500">Sign in to manage your business workspace.</p><form onSubmit={submit} className="mt-7 space-y-4"><label className="block text-xs font-bold text-slate-600">Email address<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]" placeholder="you@example.com"/></label><label className="block text-xs font-bold text-slate-600">Password<input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#635BFF]" placeholder="Your password"/></label>{error&&<p role="alert" className="text-xs font-semibold text-rose-600">{error}</p>}<button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy?"Signing in…":"Sign in"}</button></form><p className="mt-6 text-center text-xs text-slate-500">New to SmartShop AI? <Link href="/register" className="font-bold text-[#635BFF]">Create an account</Link></p></section></main>;
}
