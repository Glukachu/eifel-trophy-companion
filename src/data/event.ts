import type { EventData } from '../types'

/**
 * Alle Inhalte der App an einer Stelle. Hier editieren, nicht im JSX.
 * Positionen (`approx`) sind BEWUSST ungefähr – Navigation läuft über den
 * Google-Maps-Namens-Deeplink (`navQuery`), nicht über diese Koordinaten.
 */
export const event: EventData = {
  name: '1. ADAC Eifel Trophy',
  series: 'Nürburgring Langstrecken-Serie (NLS)',
  roundLabel: 'Lauf 6 / 2026',
  premiere: true,
  premiereNote: 'Premiere – die erste Auflage dieses Rennens.',
  format: '4-Stunden-Rennen · GP-Strecke + Nordschleife',
  circuit: 'Nürburgring',
  carsApprox: 165,
  classesApprox: 24,
  dateISO: '2026-06-20',
  dateLabel: 'Samstag, 20. Juni 2026',
  navAddress: 'Nürburgring Grand-Prix-Strecke, 53520 Nürburg',
  navQuery: 'Nürburgring Grand-Prix-Strecke 53520 Nürburg',

  tickets: {
    lines: [
      'Tickets ab 25 € – gültig für GP-Tribüne, Brünnchen oder Pflanzgarten.',
      'Parken 10 €.',
      'Im Ticket enthalten: Fahrerlager, Boxengasse und Startaufstellung.',
      'Kinder bis 14 Jahre frei.',
    ],
  },

  links: {
    liveTiming: 'https://www.nuerburgring-langstrecken-serie.de/language/de/live/',
    eventPage: 'https://www.nuerburgring-langstrecken-serie.de/language/de/2026-1-adac-eifel-trophy/',
    livestream: 'https://www.motorsport-total.com/langstrecke/livestream/vln-langstreckenmeisterschaft',
    webcamGp: 'https://panorama.nuerburgring.de/grand-prix',
    tour360: 'https://www.nuerburgring.de/location360/',
    parking: 'https://www.nuerburgring.de/info/nuerburgring/parking',
  },

  schedule: [
    { id: 'quali', start: '08:30', end: '10:00', title: 'Qualifying', kind: 'quali' },
    { id: 'pitwalk', start: '10:20', end: '11:00', title: 'Pitwalk', kind: 'pit', note: 'Boxengasse offen', tag: 'Vor Ort' },
    { id: 'grid', start: '11:00', end: '11:40', title: 'Startaufstellung', kind: 'grid-setup', tag: 'Vor Ort' },
    { id: 'gridwalk', start: '11:10', end: '11:30', title: 'Gridwalk', kind: 'gridwalk', note: 'Zwischen den Autos auf der Startaufstellung', tag: 'Vor Ort' },
    { id: 'race', start: '12:00', end: '16:00', title: 'Rennen', kind: 'race', note: '4 Stunden, GP + Nordschleife' },
  ],

  pois: [
    { id: 'bruennchen', name: 'Brünnchen', category: 'spot', blurb: 'Kult-Zuschauerpunkt an der Nordschleife – enge Kurvenkombi, viel Action, oft volle Hänge.', approx: [50.3378, 6.9762], navQuery: 'Brünnchen Nürburgring Nordschleife' },
    { id: 'pflanzgarten', name: 'Pflanzgarten', category: 'spot', blurb: 'Schneller Nordschleifen-Abschnitt mit Sprungkuppe – spektakulär, etwas Fußweg.', approx: [50.3402, 6.974], navQuery: 'Pflanzgarten Nürburgring Nordschleife' },
    { id: 't3', name: 'GP-Tribüne T3', category: 'spot', blurb: 'Blick auf die Anbremszone nach Start/Ziel – guter Überblick aufs Feld.', approx: [50.336, 6.9505], navQuery: 'Tribüne T3 Nürburgring' },
    { id: 't4', name: 'Tribüne T4 (Mercedes-Arena)', category: 'spot', blurb: 'Im langsamen Arena-Bereich – Autos nah und gut sichtbar.', approx: [50.334, 6.9432], navQuery: 'Mercedes-Arena Tribüne Nürburgring' },
    { id: 't12', name: 'GP-Tribüne T12', category: 'spot', blurb: 'An der letzten Kurve vor Start/Ziel – Boxengasse und Zieleinfahrt im Blick.', approx: [50.3372, 6.9472], navQuery: 'Tribüne T12 Nürburgring' },

    { id: 'p-a5', name: 'Parken P A5', category: 'parken', blurb: 'Parkbereich nahe GP-Strecke. Parkticket 10 €.', approx: [50.3392, 6.943], navQuery: 'Parkplatz A5 Nürburgring' },
    { id: 'p-a6', name: 'Parken P A6', category: 'parken', blurb: 'Parkbereich nahe GP-Strecke. Parkticket 10 €.', approx: [50.3405, 6.9455], navQuery: 'Parkplatz A6 Nürburgring' },
    { id: 'p-a7', name: 'Parken P A7', category: 'parken', blurb: 'Parkbereich nahe GP-Strecke. Parkticket 10 €.', approx: [50.3418, 6.948], navQuery: 'Parkplatz A7 Nürburgring' },

    { id: 'box77', name: 'Box 77', category: 'essen', blurb: 'Imbiss an der GP-Strecke – schnelle Stärkung ohne langen Weg.', approx: [50.3349, 6.9468], navQuery: 'Box 77 Nürburgring' },
    { id: 'boulevard', name: 'Ring-Boulevard (Gastro)', category: 'essen', blurb: 'Restaurants und Imbisse im Ring-Boulevard, überdacht – gut bei Regen.', approx: [50.3338, 6.9457], navQuery: 'ring°boulevard Nürburgring' },

    { id: 'wc', name: 'WC / Toiletten', category: 'service', blurb: 'Sanitäranlagen im GP-Bereich und an den großen Tribünen.', approx: [50.3352, 6.9478], navQuery: 'Toiletten Nürburgring GP' },
    { id: 'atm', name: 'Geldautomat', category: 'service', blurb: 'Bargeld ziehen – nicht überall wird Karte akzeptiert.', approx: [50.334, 6.946], navQuery: 'Geldautomat Nürburgring' },
    { id: 'medic', name: 'Erste Hilfe', category: 'service', blurb: 'Sanitätsstation im GP-Bereich.', approx: [50.3358, 6.949], navQuery: 'Erste Hilfe Nürburgring' },
    { id: 'fanshop', name: 'Fanshop', category: 'service', blurb: 'Offizieller Nürburgring-Fanshop.', approx: [50.3336, 6.9455], navQuery: 'Nürburgring Fanshop' },
    { id: 'ck', name: 'CK-Modelcars', category: 'service', blurb: 'Modellauto-Shop am Ring – für Sammler ein Pflichtstopp.', approx: [50.3334, 6.945], navQuery: 'CK-Modelcars Nürburgring' },
    { id: 'paddock', name: 'Paddock Legends', category: 'service', blurb: 'Shop für Motorsport-Memorabilia & Lifestyle.', approx: [50.3333, 6.9447], navQuery: 'Paddock Legends Nürburgring' },
    { id: 'racewear', name: 'Racewear', category: 'service', blurb: 'Renn-Bekleidung und Ausrüstung.', approx: [50.3335, 6.9452], navQuery: 'Racewear Nürburgring' },
  ],

  liveActions: [
    { id: 'timing', label: 'Live-Timing', desc: 'Zeiten, Positionen und Abstände in Echtzeit.', url: 'https://www.nuerburgring-langstrecken-serie.de/language/de/live/' },
    { id: 'stream', label: 'Livestream', desc: 'Kostenloser Stream des Rennens.', url: 'https://www.motorsport-total.com/langstrecke/livestream/vln-langstreckenmeisterschaft' },
    { id: 'webcam', label: 'Webcam GP (360°)', desc: 'Panorama-Blick auf die Grand-Prix-Strecke.', url: 'https://panorama.nuerburgring.de/grand-prix' },
  ],

  entries: {
    availableFromISO: '2026-06-17',
    availableFromLabel: 'Mittwoch, 17. Juni',
    note: 'Die offizielle Teilnehmerliste wird erst kurz vor dem Wochenende veröffentlicht.',
    classExplainer:
      'Im NLS-Feld fahren rund zwei Dutzend Klassen gemeinsam. Vorne kämpfen die GT3 (Klasse SP9) um den Gesamtsieg, dahinter ein breites Feld vom Cup-Porsche über TCR-Tourenwagen bis zu seriennahen und alternativ angetriebenen Autos. Die genaue Klassen-Aufteilung steht mit der Teilnehmerliste fest.',
    classes: [
      { code: 'SP9', label: 'GT3 – die Top-Klasse, kämpft um den Gesamtsieg' },
      { code: 'SP-X', label: 'Prototypen & Sonderfahrzeuge' },
      { code: 'SP-PRO', label: 'Seriennahe Werks-/Pro-Fahrzeuge' },
      { code: 'Cup2', label: 'Porsche 911 GT3 Cup' },
      { code: 'Cup3', label: 'Porsche 718 Cayman' },
      { code: 'TCR', label: 'Tourenwagen nach TCR-Reglement' },
      { code: 'SP3–SP10', label: 'Klassen nach Hubraum/Leistung' },
      { code: 'V / VT', label: 'Seriennahe Fahrzeuge' },
      { code: 'AT', label: 'Alternative Antriebe' },
    ],
    docsLink: {
      label: 'BOP & Dokumente (Event-Seite)',
      url: 'https://www.nuerburgring-langstrecken-serie.de/language/de/2026-1-adac-eifel-trophy/',
    },
  },

  info: [
    {
      id: 'tickets',
      title: 'Tickets & Preise',
      lines: [
        'Tickets ab 25 € (GP-Tribüne, Brünnchen oder Pflanzgarten).',
        'Parken 10 €. Kinder bis 14 Jahre frei.',
        'Enthalten: Fahrerlager, Boxengasse, Startaufstellung.',
      ],
    },
    {
      id: 'anfahrt',
      title: 'Anfahrt & Parken',
      lines: [
        'Adresse fürs Navi: Nürburgring Grand-Prix-Strecke, 53520 Nürburg.',
        'Parkbereiche A5 / A6 / A7 liegen nah an der GP-Strecke.',
      ],
      link: { label: 'Parken & Anfahrt (offiziell)', url: 'https://www.nuerburgring.de/info/nuerburgring/parking' },
    },
    {
      id: 'tour',
      title: 'Gelände vorab erkunden',
      lines: ['360°-Tour über das Nürburgring-Gelände – zur Orientierung vor dem Besuch.'],
      link: { label: '360°-Tour öffnen', url: 'https://www.nuerburgring.de/location360/' },
    },
    {
      id: 'radio',
      title: 'Radio Nürburgring',
      lines: ['Vor Ort begleitet Radio Nürburgring das Renngeschehen mit Kommentar und Infos. Empfang über Radio bzw. Stream.'],
    },
    {
      id: 'attribution',
      title: 'Bildnachweis',
      lines: ['Header-Foto: SunflowerYuri, „Frikadelli Racing 2023 – Nürburgring Endurance Series", lizenziert unter CC BY-SA 4.0, via Wikimedia Commons.'],
      link: { label: 'Bildquelle ansehen', url: 'https://commons.wikimedia.org/wiki/File:Frikadelli_Racing_2023_N%C3%BCrburgring_Endurance_Series.jpg' },
    },
  ],

  heroImage: {
    src: '/hero.jpg',
    alt: 'Frikadelli-Racing-Porsche 911 GT3 R bei der NLS am Nürburgring',
    attribution: 'Foto: SunflowerYuri, „Frikadelli Racing 2023 – Nürburgring Endurance Series", CC BY-SA 4.0, via Wikimedia Commons.',
  },

  disclaimer:
    'Inoffizieller Begleiter. Keine Verbindung zum Nürburgring oder zur NLS. Alle Angaben ohne Gewähr – Zeiten und Details bitte vor Ort bzw. über die offiziellen Kanäle prüfen.',
}
