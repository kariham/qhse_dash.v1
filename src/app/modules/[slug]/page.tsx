import Link from "next/link";
import { notFound } from "next/navigation";
import { modules } from "@/lib/modules";
import ModuleWorkspace from "@/components/ModuleWorkspace";

export function generateStaticParams() { return modules.map(m => ({ slug: m.href.split("/").pop()! })); }

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = modules.find(m => m.href.endsWith("/" + slug));
  if (!item) notFound();
  const Icon = item.icon;
  const liveModule = slug === "meldingen" || slug === "actiepunten";
  return <main className="min-h-screen p-5 md:p-8"><div className="max-w-6xl mx-auto">
    <Link href="/dashboard" className="text-sm text-teal-700 font-semibold">← Terug naar dashboard</Link>
    <div className="bg-white border rounded-2xl p-6 md:p-8 mt-5">
      <div className="inline-flex p-3 bg-slate-100 rounded-xl"><Icon size={26}/></div>
      <h1 className="text-3xl font-bold mt-4">{item.title}</h1>
      <p className="text-slate-500 mt-2">{item.description}</p>
      {liveModule ? <ModuleWorkspace kind={slug as "meldingen" | "actiepunten"} /> :
        <div className="mt-8 border border-dashed border-slate-300 rounded-xl p-8 text-center">
          <div className="font-semibold">Module klaar voor inrichting</div>
          <p className="text-sm text-slate-500 mt-2 max-w-xl mx-auto">Deze module volgt in een volgende ontwikkelfase. Meldingen en actiepunten zijn nu als eerste volledig uitgewerkt.</p>
        </div>}
    </div>
  </div></main>;
}
