import type { Locale } from "@/lib/i18n/shared";

/** Privacy policy text, per locale. Kept in code (not the CMS) because it
 * describes what the code itself does with personal data — update it whenever
 * a form, cookie or third-party service is added or removed. */

export const PRIVACY_CONTACT_EMAIL = "info@martina-briski.com";
export const PRIVACY_LAST_UPDATED = "2026-12-10";

type Section = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

type PrivacyContent = {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
};

const hr: PrivacyContent = {
  title: "Politika privatnosti",
  lastUpdated: "Zadnje ažurirano",
  intro:
    "Ova politika objašnjava koje osobne podatke prikupljam putem web stranice martina-briski.com, zašto ih prikupljam, koliko ih dugo čuvam i koja su tvoja prava u skladu s Općom uredbom o zaštiti podataka (GDPR).",
  sections: [
    {
      heading: "Voditelj obrade",
      paragraphs: [
        `Voditelj obrade osobnih podataka je Martina Briški. Za sva pitanja o privatnosti možeš mi pisati na ${PRIVACY_CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "Koje podatke prikupljam",
      items: [
        "Kontakt forma: ime, e-mail adresa, tema i sadržaj poruke — kako bih ti mogla odgovoriti.",
        "Prijava na newsletter i preuzimanje besplatnih sadržaja: ime, prezime i e-mail adresa — kako bih ti slala newsletter i besplatne materijale.",
        "Prijava na newsletter putem kontakt forme, narudžbe ili prijave na događaj: ako označiš kućicu „Želim primati newsletter“, tvoje ime i e-mail dodaju se na popis za newsletter. Kućica nije obavezna.",
        "Narudžbe iz trgovine: ime, e-mail, broj telefona, adresa za dostavu i napomena — kako bih obradila i dostavila narudžbu.",
        "Prijave na događaje: ime, e-mail, broj telefona i poruka — kako bih organizirala događaj i javila ti se.",
      ],
    },
    {
      heading: "Pravna osnova",
      items: [
        "Izvršenje ugovora ili radnje na tvoj zahtjev prije sklapanja ugovora (narudžbe, prijave na događaje, odgovori na upite) — čl. 6. st. 1. (b) GDPR-a.",
        "Privola (newsletter) — čl. 6. st. 1. (a) GDPR-a. Privolu možeš povući u bilo kojem trenutku putem poveznice za odjavu u svakom e-mailu ili pisanjem na gornju adresu.",
        "Legitimni interes (zaštita forme od spama i zlouporabe) — čl. 6. st. 1. (f) GDPR-a.",
        "Zakonska obveza (čuvanje računovodstvene dokumentacije o narudžbama) — čl. 6. st. 1. (c) GDPR-a.",
      ],
    },
    {
      heading: "Kolačići",
      paragraphs: [
        "Stranica ne koristi analitičke ni marketinške kolačiće. Koriste se samo nužni kolačići:",
      ],
      items: [
        "locale — pamti odabrani jezik stranice (do 1 godine).",
        "admin_session — prijava u administraciju stranice; postavlja se samo administratoru.",
      ],
    },
    {
      heading: "Vanjski servisi (izvršitelji obrade)",
      items: [
        "MailerLite (MailerLite UAB, Litva, EU) — slanje newslettera, uključujući mail dobrodošlice nakon prijave.",
        "Cloudflare Turnstile (Cloudflare, Inc.) — zaštita formi od spama; prilikom provjere obrađuju se tehnički podaci o pregledniku i IP adresa.",
        "Cloudflare R2 (Cloudflare, Inc.) — pohrana slika i datoteka na stranici.",
        "Google Maps (Google Ireland Ltd.) — karta na stranici Kontakt. Karta se učitava tek kada klikneš „Prikaži kartu“; tada Google može postaviti vlastite kolačiće i obraditi tvoju IP adresu.",
        "netcup GmbH (Karlsruhe, Njemačka, EU) — hosting web stranice i baze podataka u kojoj se čuvaju podaci iz formi.",
      ],
    },
    {
      heading: "Prijenos podataka izvan EU",
      paragraphs: [
        "Neki od navedenih pružatelja (Cloudflare, Google) mogu obrađivati podatke izvan Europskog gospodarskog prostora. U tom slučaju prijenos se temelji na Okviru za privatnost podataka EU–SAD ili standardnim ugovornim klauzulama Europske komisije.",
      ],
    },
    {
      heading: "Koliko dugo čuvam podatke",
      items: [
        "Poruke iz kontakt forme: do 2 godine od zadnje komunikacije.",
        "Newsletter: dok se ne odjaviš.",
        "Narudžbe: koliko propisuju računovodstveni i porezni propisi (u pravilu 11 godina).",
        "Prijave na događaje: do 1 godine nakon održanog događaja.",
      ],
    },
    {
      heading: "Tvoja prava",
      paragraphs: [
        "Imaš pravo zatražiti pristup svojim podacima, njihov ispravak ili brisanje, ograničenje obrade, prenosivost podataka te uložiti prigovor na obradu. Ako se obrada temelji na privoli, možeš je povući u bilo kojem trenutku. Zahtjev pošalji na " +
          `${PRIVACY_CONTACT_EMAIL}.`,
        "Imaš pravo podnijeti pritužbu nadzornom tijelu — Agenciji za zaštitu osobnih podataka (AZOP), Selska cesta 136, 10000 Zagreb, azop.hr.",
      ],
    },
    {
      heading: "Izmjene",
      paragraphs: [
        "Ovu politiku mogu povremeno ažurirati. Datum zadnje izmjene naveden je na vrhu stranice.",
      ],
    },
  ],
};

const en: PrivacyContent = {
  title: "Privacy Policy",
  lastUpdated: "Last updated",
  intro:
    "This policy explains what personal data I collect through martina-briski.com, why I collect it, how long I keep it and what your rights are under the General Data Protection Regulation (GDPR).",
  sections: [
    {
      heading: "Data controller",
      paragraphs: [
        `The controller of your personal data is Martina Briški. For any privacy question, write to ${PRIVACY_CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: "What data I collect",
      items: [
        "Contact form: name, email address, topic and message — so I can reply to you.",
        "Newsletter sign-up and free content downloads: first name, last name and email address — to send you the newsletter and free materials.",
        "Newsletter sign-up via the contact, order or event form: if you tick the “I'd like to receive the newsletter” box, your name and email are added to the newsletter list. The box is optional.",
        "Shop orders: name, email, phone number, shipping address and note — to process and deliver your order.",
        "Event applications: name, email, phone number and message — to organise the event and get back to you.",
      ],
    },
    {
      heading: "Legal basis",
      items: [
        "Performance of a contract or steps taken at your request before entering into one (orders, event applications, replies to enquiries) — Art. 6(1)(b) GDPR.",
        "Consent (newsletter) — Art. 6(1)(a) GDPR. You can withdraw consent at any time via the unsubscribe link in every email or by writing to the address above.",
        "Legitimate interest (protecting forms from spam and abuse) — Art. 6(1)(f) GDPR.",
        "Legal obligation (keeping accounting records of orders) — Art. 6(1)(c) GDPR.",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "This site does not use analytics or marketing cookies. Only strictly necessary cookies are used:",
      ],
      items: [
        "locale — remembers the language you chose (up to 1 year).",
        "admin_session — login to the site administration; set only for the administrator.",
      ],
    },
    {
      heading: "Third-party services (processors)",
      items: [
        "MailerLite (MailerLite UAB, Lithuania, EU) — sending the newsletter, including the welcome email after signing up.",
        "Cloudflare Turnstile (Cloudflare, Inc.) — protecting forms from spam; technical browser data and your IP address are processed during the check.",
        "Cloudflare R2 (Cloudflare, Inc.) — storing images and files shown on the site.",
        "Google Maps (Google Ireland Ltd.) — the map on the Contact page. The map only loads when you click “Show map”; Google may then set its own cookies and process your IP address.",
        "netcup GmbH (Karlsruhe, Germany, EU) — hosting of the website and the database where form submissions are stored.",
      ],
    },
    {
      heading: "Transfers outside the EU",
      paragraphs: [
        "Some of these providers (Cloudflare, Google) may process data outside the European Economic Area. Such transfers rely on the EU–US Data Privacy Framework or the European Commission's Standard Contractual Clauses.",
      ],
    },
    {
      heading: "How long I keep data",
      items: [
        "Contact form messages: up to 2 years after our last communication.",
        "Newsletter: until you unsubscribe.",
        "Orders: as long as accounting and tax rules require (generally 11 years).",
        "Event applications: up to 1 year after the event.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "You have the right to access your data, have it corrected or erased, restrict its processing, receive it in a portable format and object to its processing. Where processing is based on consent, you can withdraw it at any time. Send requests to " +
          `${PRIVACY_CONTACT_EMAIL}.`,
        "You also have the right to lodge a complaint with the supervisory authority — the Croatian Personal Data Protection Agency (AZOP), Selska cesta 136, 10000 Zagreb, azop.hr.",
      ],
    },
    {
      heading: "Changes",
      paragraphs: [
        "I may update this policy from time to time. The date of the latest change is shown at the top of this page.",
      ],
    },
  ],
};

const content: Record<Locale, PrivacyContent> = { hr, en };

export function getPrivacyContent(locale: Locale): PrivacyContent {
  return content[locale];
}
