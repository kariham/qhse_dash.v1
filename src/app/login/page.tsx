 "use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function LoginPage() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage(error.message); else window.location.href = "/dashboard";
  }
  return <main className="min-h-screen flex items-center justify-center p-5">
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 w-full max-w-md">
      <div className="text-teal-700 font-bold tracking-wide text-sm">QHSE MANAGEMENT</div>
      <h1 className="text-3xl font-bold mt-2">Welkom terug</h1>
      <p className="text-slate-500 mt-2 mb-7">Meld je aan bij het PreventiePlatform.</p>
      <label className="block text-sm font-semibold mb-1">E-mailadres</label>
      <input className="w-full border rounded-lg p-3 mb-4" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
      <label className="block text-sm font-semibold mb-1">Wachtwoord</label>
      <input className="w-full border rounded-lg p-3 mb-5" type="password" required value={password} onChange={e=>setPassword(e.target.value)} />
      <button disabled={busy} className="w-full rounded-lg bg-navy text-white p-3 font-semibold disabled:opacity-50">{busy ? "Bezig..." : "Aanmelden"}</button>
      {message && <p className="text-red-600 text-sm mt-4">{message}</p>}
      <p className="text-xs text-slate-400 mt-6">Accounts worden beheerd via de beveiligde Supabase-authenticatie.</p>
    </form>
  </main>;
}
