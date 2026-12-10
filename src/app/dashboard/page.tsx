import Link from "next/link";
import { ArrowUpRight, AlertTriangle, ClipboardCheck, CalendarClock, GraduationCap } from "lucide-react";
import { modules } from "@/lib/modules";
import { createClient } from "@/lib/supabase/server";

const stats = [
  { label: "Open meldingen", value: "—", note: "Koppeling met registraties", icon: AlertTriangle },
  { label: "Open actiepunten", value: "—", note: "Opvolging en deadlines", icon: ClipboardCheck },
  { label: "Keuringen binnenkort", value: "—", note: "Periodieke planning", icon: CalendarClock },
  { label: "Attesten te vernieuwen", value: "—", note: "Competentiebeheer", icon: GraduationCap }
];
export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <main className="min-h-screen">
    <header className="bg-navy text-white px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div><div className="text-xs tracking-[.2em] text-teal-300 font-bold">QHSE MANAGEMENT</div><div className="text-xl font-bold mt-1">PreventiePlatform</div></div>
        <div className="text-sm text-slate-200">{user?.email ?? "Demo-omgeving"}</div>
      </div>
    </header>
    <div className="max-w-7xl mx-auto p-5 md:p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
        <div><p className="text-teal-700 font-semibold text-sm">OVERZICHT</p><h1 className="text-3xl font-bold mt-1">Dashboard</h1><p className="text-slate-500 mt-2">Centraal overzicht van preventie en veiligheid.</p></div>
        <div className="text-xs text-slate-500 bg-white border rounded-lg px-3 py-2">Eerste versie · gegevenskoppeling volgt</div>
      </div>
      <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-9">
        {stats.map((s) => <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex justify-between"><span className="text-sm text-slate-500">{s.label}</span><s.icon size={19} className="text-teal-700"/></div>
          <div className="text-3xl font-bold mt-3">{s.value}</div><div className="text-xs text-slate-400 mt-2">{s.note}</div>
        </div>)}
      </section>
      <div className="flex items-center justify-between mb-4"><h2 className="text-xl font-bold">Preventiemodules</h2><span className="text-sm text-slate-500">12 onderdelen</span></div>
      <section className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {modules.map((m) => <Link key={m.href} href={m.href} className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-teal-400 hover:shadow-md transition">
          <div className="flex justify-between items-start"><div className="rounded-lg bg-slate-100 p-3 text-navy"><m.icon size={22}/></div><ArrowUpRight size={18} className="text-slate-300 group-hover:text-teal-700"/></div>
          <h3 className="font-bold text-lg mt-4">{m.title}</h3><p className="text-sm text-slate-500 mt-1 leading-6">{m.description}</p>
        </Link>)}
      </section>
      <p className="text-xs text-slate-400 mt-10">Deze basisversie is een startpunt. Registreer nog geen echte incident-, personeels- of Seveso-gegevens voordat databasebeveiliging, rollen, back-ups en bedrijfsgoedkeuring zijn gevalideerd.</p>
    </div>
  </main>;
}
