# Eman Academy: projectgeheugen

Lees dit eerst. Werk dit bestand bij als er iets verandert.

## Wat het is

- Site voor Eman Academy: voetbaltraining van Sam Eman in Den Haag.
- Spelers van 7 tot 14 jaar, maximaal 5 per groep, 60 minuten, het hele jaar door.
- Live: https://eman-academy-site.vercel.app (tijdelijk wachtwoord `eman2026`, zie `src/app/password-gate.tsx`).
- Vercel bouwt automatisch: `main` is productie, elke andere branch krijgt een preview.

## Voor wie (users)

- Beslisser: de ouder. Die kiest en betaalt.
- Gebruiker: het kind (7-14) dat traint.
- De site moet leuk, vertrouwd en waardevol voelen voor ouders.
- Ouders willen weten: wie is de trainer, wat gebeurt er op de training, wat kost het, wat merk ik ervan.

## Doel van de site

- Een funnel, in de lijn van Alex Hormozi: bezoeker naar proeftraining (€14,99).
- Volgorde: hero, 3 USP's, Sam, training, prijzen, maandrapport, contact.
- Precies 3 USP's, benoemd als duurzame concurrentievoordelen. Kandidaten:
  - Maximaal 5 spelers per groep.
  - Trainer die voor het nationale team van Aruba speelde en UEFA C heeft.
  - Elke maand een rapport per speler.
- Prijzen zijn heel belangrijk. Denk goed na over hoe ze gepresenteerd worden.

## Vaste feiten

- Jaarplan €99 per maand (12 maanden, inclusief shirt, broek en bidon, uitgereikt na maand 2).
- Flex €125 per maand (opzeggen voor de 15e, stopt einde volgende maand, shirt €35 verplicht na maand 1).
- Privétraining €49 per sessie.
- Proeftraining €14,99. Extra sessie voor abonnees €25.
- Sam: nationaal team Aruba, SVV Scheveningen, Spartaan '20. Trainer JO13-1 SVV Scheveningen (hoofdklasse). UEFA C, Fitness A, UEFA B verwacht in 2026.
- WhatsApp Sam: +31 6 45358132. Instagram: @emanacademy.
- Aanmelden gaat via WhatsApp met een vooraf ingevuld bericht. Er is geen mailkoppeling.
- Een Catalina Group onderneming.

## Verzonnen, nog te checken met Sam

- Rooster, locatie, opbouw van de training, FAQ, extra voorwaarden. Volledige lijst: `NOG-CHECKEN.md`.
- De testimonial van de vader is een placeholder. Die blijft staan tot er echte zijn.
- Alle namen en cijfers in het voorbeeldrapport.

## Stijl

- Niet te wit. Beige achtergrond (`paper`), het blauw van de oude site (`navy`), geen geel (eigenaar wil het niet).
- Breed opgezet, met grote foto's. Het moet leven hebben en niet saai zijn.
- Meerdere pagina's. Niet alles op één pagina.
- Het maandrapport is een eigen pagina met een voorbeeld, en je moet terug kunnen.
- Geen screenshots van eigen pagina's als afbeelding gebruiken.
- Er zijn maar 3 foto's (`public/hero-bg.jpg` is stock, `sam.jpg`, `actie.jpg`). Er komen voorlopig geen nieuwe.

## Het mag niet op een AI-site lijken

De eigenaar herkent dit direct en wil het niet zien:

- Kleine labeltjes in hoofdletters boven koppen.
- Koppen in twee kleuren of met een gekleurde streep eronder.
- Genummerde kaartjes (01, 02, 03) en kaarten met een gekleurde rand links.
- Lopende tekstbanden, badges en pilletjes.
- Slogans en "geen X, maar Y"-zinnen. Schrijf zoals een trainer praat.
- Bijschriften die uitleggen wat je al ziet (zoals "Sam staat rechts").
- Sam's verhaal niet dramatisch maken. Het oude verhaal vond de eigenaar cringe.

## Manier van werken

- Stel eerst vragen, bouw daarna. Niet zomaar beginnen.
- Daarna heb je vrijheid: eigen creativiteit gebruiken en dingen toevoegen mag.
- Antwoord kort en skimbaar, in het Nederlands.
- Pushen mag, ook naar `main`.

## Stand van zaken

- `main` is live met de nieuwe versie (zelfde als `redesign-v3`).
  - Pagina's: Home, Over Sam, Training, Prijzen, Maandrapport (+ voorbeeld), Vragen, Aanmelden.
  - Home volgt de funnel: hero, 3 USP's, verschil met de club, Sam, training, prijzen, maandrapport, aanmelden in stappen, vragen, oproep.
  - De 3 USP's: Sam traint zelf (Aruba, Zuid-Amerikaanse manier van spelen), nooit meer dan 5 kinderen, elke maand een rapport.
  - Geld-terug-garantie op de proeftraining en wachtlijst als een groep vol is (akkoord eigenaar).
  - Voorbeeldrapport is een dashboard: maandkeuze (dec t/m mrt), weergaven voor ouders, speler en trainer, metingen per maand, doelen die automatisch op gehaald/niet gehaald gaan, opslaan als pdf.
  - Logo: clubwapen (schild met middenlijn, middencirkel en E) plus woordmerk in Bebas (`src/components/logo.tsx`, favicon `src/app/icon.svg`).
  - Foto van Sam (`sam.jpg`) staat overal onbijgesneden, in de eigen verhouding. Niet inzoomen.
- Geen geel meer, nergens. Kleuren: beige (paper, cream, sand), navy en wit.
- Geen gekleurde tekst: tekst is navy, inkt of wit.
- Geen ster- of sparkle-vormen gebruiken: die lezen als AI-icoon.
- Geen schuin gedraaide kaarten.
- Alles wat verzonnen is staat in `NOG-CHECKEN.md`; teksten in `src/content/site.ts`, rapportdata in `src/content/rapport-data.ts`.

## Techniek

- Next.js 16 (App Router), React 19, Tailwind 4. Lees `AGENTS.md` voor je Next-code schrijft.
- Pagina's staan in `src/app/(site)/`, gedeelde onderdelen in `src/components/`.
- Kleuren en lettertypes staan in `src/app/globals.css` onder `@theme`.
- Rapportdata: `src/content/rapport-data.ts`. Grafieken: `src/components/rapport.tsx`. Dashboard: `src/components/dashboard.tsx`.
- Teksten, prijzen, rooster, FAQ: `src/content/site.ts`.
- Gedeelde blokken (prijskaarten, garantie, vragen): `src/components/blocks.tsx`.
- Contactgegevens en knopstijlen: `src/components/site.ts`.
