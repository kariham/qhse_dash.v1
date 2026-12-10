import {
  Bell, ClipboardCheck, ListChecks, FileCheck2, GraduationCap, HardHat,
  Users, FlaskConical, Flame, FolderOpen, BarChart3, CalendarClock
} from "lucide-react";

export const modules = [
  { title: "Meldingen", description: "Ongevallen, incidenten, bijna-ongevallen en onveilige situaties.", href: "/modules/meldingen", icon: Bell, color: "red" },
  { title: "Inspecties", description: "Veiligheidsrondes, werkplekinspecties en vaststellingen.", href: "/modules/inspecties", icon: ClipboardCheck, color: "blue" },
  { title: "Actiepunten", description: "Verantwoordelijke, prioriteit, deadline en status.", href: "/modules/actiepunten", icon: ListChecks, color: "amber" },
  { title: "Werkvergunningen", description: "Aanvraag, risicoanalyse, vrijgave en afsluiting.", href: "/modules/werkvergunningen", icon: FileCheck2, color: "violet" },
  { title: "Keuringen & onderhoud", description: "Installaties, arbeidsmiddelen en periodieke keuringen.", href: "/modules/keuringen", icon: CalendarClock, color: "teal" },
  { title: "Opleidingen & attesten", description: "Competenties, certificaten en vervaldata.", href: "/modules/opleidingen", icon: GraduationCap, color: "blue" },
  { title: "PBM-beheer", description: "Uitgifte, voorraad, maten en vervangingen.", href: "/modules/pbm", icon: HardHat, color: "amber" },
  { title: "Contractors", description: "Registratie, instructies en documentcontrole.", href: "/modules/contractors", icon: Users, color: "violet" },
  { title: "Chemische stoffen", description: "SDS, CLP/GHS-classificatie en opslaginformatie.", href: "/modules/chemicalien", icon: FlaskConical, color: "teal" },
  { title: "ATEX & Seveso", description: "Zones, apparatuurregister en actieopvolging.", href: "/modules/atex-seveso", icon: Flame, color: "red" },
  { title: "Documenten", description: "Procedures, risicoanalyses, WPI en werkinstructies.", href: "/modules/documenten", icon: FolderOpen, color: "blue" },
  { title: "Rapportages", description: "KPI's, kwartaaloverzichten en managementrapporten.", href: "/modules/rapportages", icon: BarChart3, color: "teal" }
] as const;
