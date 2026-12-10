# QHSE PreventiePlatform

Zelfstandige webapplicatie als startbasis voor preventie- en QHSE-beheer in een chemische/Seveso-omgeving.

## Inbegrepen in deze eerste basisversie
- Next.js-applicatie met responsive dashboard
- Login via Supabase Auth
- Navigatie naar 12 preventiemodules
- Eerste databaseschema voor meldingen, actiepunten, inspecties, keuringen, opleidingen en toolboxen
- Werkende meldingenregistratie met categorie, ernst, locatie, omschrijving en foto-upload
- Werkend actiepuntenregister met prioriteit, verantwoordelijke, deadline en statusbeheer
- Filters en statuswijzigingen voor meldingen en actiepunten
- Voorbeeldomgeving en basisprojectstructuur voor GitHub/Vercel

## Nog niet operationeel
De modules Meldingen en Actiepunten hebben registratie, lijstweergave, filters en statuswijziging. Foto's bij meldingen worden in een private Supabase Storage-bucket geplaatst. De overige modules zijn nog startschermen. Volledige rolgebaseerde rechten, audittrail, automatische notificaties, formele goedkeuringsflows en productiehardening moeten nog worden gebouwd en getest. Gebruik dit nog niet voor echte bedrijfs- of persoonsgegevens.

## Lokaal starten
1. Installeer Node.js 20 of hoger.
2. Maak een Supabase-project aan.
3. Kopieer `.env.example` naar `.env.local` en vul de Supabase URL en anon key in.
4. Voer `supabase/schema.sql` uit in de SQL Editor van Supabase.
5. Maak in Supabase Auth een testgebruiker aan.
6. Voer uit:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## GitHub en Vercel
- Push de projectmap naar een private GitHub-repository.
- Importeer de repository in Vercel.
- Voeg `NEXT_PUBLIC_SUPABASE_URL` en `NEXT_PUBLIC_SUPABASE_ANON_KEY` toe als environment variables.
- Deploy.

## Belangrijke beveiligingspunten voor bedrijfsgebruik
- Laat IT/security de hosting, verwerkersovereenkomst, regio, back-ups en toegangsbeveiliging goedkeuren.
- Voeg organisatie-/vestigingsscheiding en gecontroleerde RLS-policies toe vóór multi-user gebruik.
- Gebruik nooit de Supabase service-role key in de browser.
- Stel bewaartermijnen, auditlogging, incidenttoegang en documentrechten vast.
- Beperk gevoelige incident- en personeelsgegevens tot bevoegde rollen.
- Valideer wettelijke processen en goedkeuringsflows met de preventiedienst en bedrijfsleiding.

## Volgende bouwstappen
1. Koppel dashboardtellingen aan de database.
2. Voeg rollen en vestigings-/afdelingsrechten toe.
3. Voeg volledige audittrail en meldingshistoriek toe.
4. Bouw inspecties, keuringen, toolboxen en opleidingen verder uit.
5. Voeg e-mail-/in-app herinneringen en PDF/Excel-rapportage toe.
