"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Plus, RefreshCw, Camera, X, CheckCircle2 } from "lucide-react";

type Kind = "meldingen" | "actiepunten";
type Incident = {
  id: string; title: string; category: string; description: string | null;
  location: string | null; severity: string; status: string; photo_path: string | null; created_at: string;
};
type Action = {
  id: string; title: string; description: string | null; priority: string;
  status: string; responsible_name: string | null; due_date: string | null; created_at: string;
};
const severityLabels: Record<string,string> = { low:"Laag", medium:"Gemiddeld", high:"Hoog", critical:"Kritiek" };
const incidentStatus: Record<string,string> = { open:"Open", investigation:"In onderzoek", actions:"Acties lopen", closed:"Afgesloten" };
const actionStatus: Record<string,string> = { open:"Open", in_progress:"In uitvoering", blocked:"Geblokkeerd", done:"Afgerond" };
const priorityLabels: Record<string,string> = { low:"Laag", medium:"Normaal", high:"Hoog", urgent:"Dringend" };

export default function ModuleWorkspace({ kind }: { kind: Kind }) {
  const supabase = createClient();
  const [rows, setRows] = useState<(Incident | Action)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("onveilige_situatie");
  const [severity, setSeverity] = useState("medium");
  const [priority, setPriority] = useState("medium");
  const [responsible, setResponsible] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    const table = kind === "meldingen" ? "incidents" : "actions";
    const { data, error } = await supabase.from(table).select("*").order("created_at", { ascending: false }).limit(100);
    if (error) setError(error.message);
    else setRows((data ?? []) as (Incident | Action)[]);
    setLoading(false);
  }, [kind]);

  useEffect(() => { void load(); }, [load]);

  function resetForm() {
    setTitle(""); setDescription(""); setLocation(""); setCategory("onveilige_situatie");
    setSeverity("medium"); setPriority("medium"); setResponsible(""); setDueDate(""); setPhoto(null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault(); if (!title.trim()) return;
    setSaving(true); setError(""); setNotice("");
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) { setError("Je sessie is verlopen. Meld je opnieuw aan."); setSaving(false); return; }

    if (kind === "meldingen") {
      let photoPath: string | null = null;
      if (photo) {
        const safeName = photo.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        photoPath = `${user.id}/${crypto.randomUUID()}-${safeName}`;
        const { error: uploadError } = await supabase.storage.from("incident-photos").upload(photoPath, photo, { upsert: false });
        if (uploadError) { setError(`Foto upload mislukt: ${uploadError.message}`); setSaving(false); return; }
      }
      const { error } = await supabase.from("incidents").insert({
        title: title.trim(), description: description.trim() || null, location: location.trim() || null,
        category, severity, reported_by: user.id, photo_path: photoPath
      });
      if (error) setError(error.message);
      else setNotice("Melding opgeslagen.");
    } else {
      const { error } = await supabase.from("actions").insert({
        title: title.trim(), description: description.trim() || null, priority,
        responsible_name: responsible.trim() || null, due_date: dueDate || null, created_by: user.id
      });
      if (error) setError(error.message);
      else setNotice("Actiepunt opgeslagen.");
    }
    setSaving(false);
    if (!error) { resetForm(); setShowForm(false); await load(); }
  }

  async function updateStatus(id: string, status: string) {
    const table = kind === "meldingen" ? "incidents" : "actions";
    const { error } = await supabase.from(table).update({ status }).eq("id", id);
    if (error) setError(error.message); else { setNotice("Status bijgewerkt."); await load(); }
  }

  const filtered = rows.filter((r) => filter === "all" || r.status === filter);
  const isIncident = kind === "meldingen";

  return <section className="mt-8">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
      <div><h2 className="text-xl font-bold">{isIncident ? "Meldingenregister" : "Actiepuntenregister"}</h2><p className="text-sm text-slate-500 mt-1">Maximaal 100 meest recente registraties.</p></div>
      <div className="flex gap-2">
        <button onClick={() => void load()} className="border rounded-lg px-3 py-2 text-sm flex items-center gap-2"><RefreshCw size={15}/> Vernieuwen</button>
        <button onClick={() => setShowForm(v=>!v)} className="bg-navy text-white rounded-lg px-4 py-2 text-sm font-semibold flex items-center gap-2"><Plus size={16}/> Nieuwe {isIncident ? "melding" : "actie"}</button>
      </div>
    </div>

    {notice && <div className="mb-4 bg-emerald-50 text-emerald-800 rounded-lg p-3 text-sm flex gap-2"><CheckCircle2 size={17}/>{notice}</div>}
    {error && <div className="mb-4 bg-red-50 text-red-700 rounded-lg p-3 text-sm">{error}</div>}

    {showForm && <form onSubmit={submit} className="bg-slate-50 border rounded-xl p-5 mb-6">
      <div className="flex justify-between items-center mb-4"><h3 className="font-bold">Nieuwe {isIncident ? "veiligheidsmelding" : "actiepunt"}</h3><button type="button" onClick={()=>setShowForm(false)} aria-label="Sluiten"><X size={18}/></button></div>
      <div className="grid md:grid-cols-2 gap-4">
        <label className="text-sm font-semibold md:col-span-2">Titel *
          <input required value={title} onChange={e=>setTitle(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white" placeholder={isIncident ? "Bijv. lekkage vastgesteld aan IBC..." : "Bijv. beschadigde slang vervangen"} />
        </label>
        <label className="text-sm font-semibold md:col-span-2">Omschrijving
          <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3} className="mt-1 w-full border rounded-lg p-3 bg-white" placeholder="Beschrijf de vaststelling, risico's en genomen maatregelen..." />
        </label>
        {isIncident ? <>
          <label className="text-sm font-semibold">Type melding
            <select value={category} onChange={e=>setCategory(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white">
              <option value="onveilige_situatie">Onveilige situatie</option><option value="bijna_ongeval">Bijna-ongeval</option><option value="ongeval">Ongeval</option><option value="milieu">Milieu-incident</option><option value="materiele_schade">Materiële schade</option><option value="overig">Overig</option>
            </select>
          </label>
          <label className="text-sm font-semibold">Ernst / risiconiveau
            <select value={severity} onChange={e=>setSeverity(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white">
              <option value="low">Laag</option><option value="medium">Gemiddeld</option><option value="high">Hoog</option><option value="critical">Kritiek</option>
            </select>
          </label>
          <label className="text-sm font-semibold md:col-span-2">Locatie
            <input value={location} onChange={e=>setLocation(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white" placeholder="Bijv. magazijn hal 2 / laadkade" />
          </label>
          <label className="text-sm font-semibold md:col-span-2">Foto toevoegen
            <span className="mt-1 flex items-center gap-2 border rounded-lg p-3 bg-white font-normal"><Camera size={17}/><input type="file" accept="image/*" capture="environment" onChange={e=>setPhoto(e.target.files?.[0] ?? null)} className="text-sm w-full"/></span>
            <span className="block text-xs text-slate-500 mt-1">Foto wordt privé opgeslagen in de beveiligde opslagbucket.</span>
          </label>
        </> : <>
          <label className="text-sm font-semibold">Prioriteit
            <select value={priority} onChange={e=>setPriority(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white">
              <option value="low">Laag</option><option value="medium">Normaal</option><option value="high">Hoog</option><option value="urgent">Dringend</option>
            </select>
          </label>
          <label className="text-sm font-semibold">Verantwoordelijke
            <input value={responsible} onChange={e=>setResponsible(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white" placeholder="Naam verantwoordelijke" />
          </label>
          <label className="text-sm font-semibold">Deadline
            <input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} className="mt-1 w-full border rounded-lg p-3 bg-white"/>
          </label>
        </>}
      </div>
      <div className="flex justify-end mt-5"><button disabled={saving} className="bg-teal-700 text-white rounded-lg px-5 py-3 font-semibold disabled:opacity-50">{saving ? "Opslaan..." : "Registratie opslaan"}</button></div>
    </form>}

    <div className="flex flex-wrap gap-2 mb-4">
      {(isIncident ? [["all","Alle"],["open","Open"],["investigation","In onderzoek"],["actions","Acties lopen"],["closed","Afgesloten"]] : [["all","Alle"],["open","Open"],["in_progress","In uitvoering"],["blocked","Geblokkeerd"],["done","Afgerond"]]).map(([value,label]) =>
        <button key={value} onClick={()=>setFilter(value)} className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${filter===value ? "bg-navy text-white border-navy" : "bg-white text-slate-600"}`}>{label}</button>
      )}
    </div>

    {loading ? <div className="p-8 text-center text-slate-500">Registraties laden...</div> :
      filtered.length === 0 ? <div className="p-8 text-center border border-dashed rounded-xl text-slate-500">Geen registraties gevonden. Maak je eerste registratie aan.</div> :
      <div className="space-y-3">{filtered.map((row) => {
        const r = row as Incident & Action;
        const statusText = isIncident ? incidentStatus[r.status] : actionStatus[r.status];
        const severityOrPriority = isIncident ? severityLabels[r.severity] : priorityLabels[r.priority];
        return <article key={r.id} className="border rounded-xl p-4 md:p-5 bg-white">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2 items-center mb-2">
                <span className={`text-xs font-bold rounded-full px-2.5 py-1 ${r.status==="closed"||r.status==="done" ? "bg-emerald-100 text-emerald-800" : r.status==="blocked"||r.severity==="critical"||r.priority==="urgent" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>{statusText}</span>
                <span className="text-xs text-slate-500">{severityOrPriority}</span>
                {isIncident && <span className="text-xs text-slate-500">{r.category?.replaceAll("_"," ")}</span>}
              </div>
              <h3 className="font-bold text-base">{r.title}</h3>
              {r.description && <p className="text-sm text-slate-600 mt-1 whitespace-pre-wrap">{r.description}</p>}
              <div className="text-xs text-slate-400 mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {isIncident && r.location && <span>Locatie: {r.location}</span>}
                {!isIncident && r.responsible_name && <span>Verantwoordelijke: {r.responsible_name}</span>}
                {!isIncident && r.due_date && <span>Deadline: {r.due_date}</span>}
                <span>Aangemaakt: {new Date(r.created_at).toLocaleDateString("nl-BE")}</span>
              </div>
            </div>
            <select aria-label="Status wijzigen" value={r.status} onChange={e=>void updateStatus(r.id,e.target.value)} className="border rounded-lg p-2 text-sm bg-white shrink-0">
              {isIncident ? Object.entries(incidentStatus).map(([v,l])=><option key={v} value={v}>{l}</option>) : Object.entries(actionStatus).map(([v,l])=><option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        </article>;
      })}</div>}
  </section>;
}
