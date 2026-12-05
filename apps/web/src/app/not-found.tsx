import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-items-center p-6"><section className="card max-w-md p-10 text-center"><p className="text-5xl font-black text-[#635BFF]">404</p><h1 className="mt-3 text-xl font-bold">Page not found</h1><p className="mt-2 text-sm text-slate-500">The page you are looking for does not exist.</p><Link href="/dashboard" className="btn-primary mt-6">Back to dashboard</Link></section></main>;
}
