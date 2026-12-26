const hr = {
  nav: {
    blog: "Blog",
    about: "O meni",
    programs: "Programi",
    practice: "Vježbe",
    events: "Događanja",
    shop: "Trgovina",
    freeContent: "Besplatan sadržaj",
    menu: "Izbornik",
    close: "Zatvori",
    cta: "Javi se",
    contact: "Kontakt",
    openSubmenu: "Otvori podizbornik",
    closeSubmenu: "Zatvori podizbornik",
    practiceItems: {
      breathTimer: "Plank",
      breathingCircle: "Ritam disanja za smireni um",
    },
  },
  footer: {
    programs: "Programi",
    pages: "Stranice",
    backToTop: "Povratak na vrh",
    privacy: "Politika privatnosti",
  },
  home: {
    label: "Blog",
    title: "Zapisi o disanju i praksi",
    photoCredit: "Foto zasluge: Katja Bidovec i Arne Hodalič",
    filterAll: "Sve",
    noPosts: "Trenutno nema objava.",
    readMore: "Pročitaj više →",
    loadMore: "Učitaj više",
    newsletterLabel: "Newsletter",
    newsletterTitle: "Ostani u vezi s praksom",
    newsletterText:
      "Novosti, nadolazeći termini i besplatni vodiči — jednom mjesečno.",
    firstNamePlaceholder: "Ime",
    lastNamePlaceholder: "Prezime",
    emailPlaceholder: "tvoj@email.com",
    subscribe: "Prijavi se",
    subscribing: "Prijava u tijeku…",
    subscribed: "Hvala na prijavi!",
  },
  forms: {
    privacyNotice: {
      before: "Slanjem forme potvrđuješ da si upoznat/a s ",
      link: "Politikom privatnosti",
      after: ".",
    },
    invalidEmail: "Unesite ispravnu email adresu",
    nameRequired: "Unesite ime i prezime",
    botCheckFailed: "Provjera nije uspjela. Pokušajte ponovno.",
    enterName: "Unesite svoje ime",
    enterFirstName: "Unesite ime",
    enterLastName: "Unesite prezime",
    enterMessage: "Unesite poruku",
    enterPhone: "Unesite broj telefona",
    enterAddress: "Unesite adresu za dostavu",
    consentRequired:
      "Molimo potvrdi suglasnost za pohranu podataka prije slanja narudžbe",
    productUnavailable: "Ovaj proizvod više nije dostupan",
    eventUnavailable: "Ovo događanje više nije dostupno",
    contentUnavailable: "Sadržaj više nije dostupan",
    sending: "Slanje…",
    newsletterOptIn:
      "Želim primati newsletter s novostima, programima i besplatnim sadržajima (odjava u svakom trenutku).",
    name: "Ime",
    email: "E-mail",
    phone: "Telefon",
    message: "Poruka",
    namePlaceholder: "Tvoje ime",
    emailPlaceholder: "tvoj@email.com",
    messagePlaceholder: "Napiši svoju poruku...",
    contact: {
      topic: "Tema",
      // value = what's stored/shown in admin (kept Croatian), label = shown to visitor
      topics: [
        { value: "Opće pitanje", label: "Opće pitanje" },
        { value: "Programi i sati", label: "Programi i sati" },
        { value: "Privatni mentorski", label: "Privatni mentorski" },
        { value: "Suradnja", label: "Suradnja" },
      ],
      submit: "Pošalji poruku",
      successTitle: "Hvala na poruci!",
      successText: "Javit ću se što prije mogu, obično u roku 1–2 dana.",
    },
    programPdf: {
      button: "Preuzmi PDF ↓",
      title: "Preuzmi vodič kroz program",
      intro: "Unesi svoje podatke i odmah dobivaš PDF.",
      submit: "Preuzmi PDF",
      ready: "Hvala! Tvoj PDF je spreman.",
      download: "Preuzmi PDF ↓",
      close: "Zatvori",
    },
    ebook: {
      intro: "Unesi podatke za preuzimanje",
      firstName: "Ime",
      lastName: "Prezime",
      submit: "Preuzmi besplatan vodič",
      download: "Preuzmi PDF ↓",
    },
    event: {
      submit: "Prijavi se",
      successTitle: "Hvala na prijavi!",
      successText: "Javit ćemo ti se uskoro.",
    },
    order: {
      buy: "Kupi",
      close: "Zatvori",
      titleWithProduct: "Naruči:",
      title: "Naruči ovaj proizvod",
      phoneOptional: "Telefon (neobavezno)",
      quantity: "Količina",
      address: "Adresa za dostavu",
      addressPlaceholder: "Ulica i kućni broj",
      postalCode: "Poštanski broj",
      city: "Grad",
      country: "Država",
      countryDefault: "Hrvatska",
      note: "Napomena (neobavezno)",
      notePlaceholder: "Npr. željena boja ili veličina",
      consent:
        "Slažem se da se moji podaci pohrane i koriste isključivo za obradu ove narudžbe.",
      submit: "Naruči",
      successTitle: "Hvala na narudžbi!",
      successText: "Javit ćemo ti se uskoro s detaljima plaćanja i dostave.",
    },
  },
  map: {
    title: "Lokacija studija",
    show: "Prikaži kartu",
    notice:
      "Karta se učitava s Google Mapsa, koji pritom može postaviti kolačiće i obraditi tvoju IP adresu.",
    openInMaps: "Otvori u Google Maps ↗",
  },
  seo: {
    home: {
      title: "Martina Briški — Ashtanga joga, dah i mentorstvo",
      description:
        "Ashtanga joga, rad s dahom i mentorski programi s Martinom Briški. Praksa koja može postojati usred stvarnog života — u studiju u Zagrebu i online.",
    },
    about: {
      title: "O meni",
      description:
        "Upoznaj Martinu Briški — učiteljicu Ashtanga joge i rada s dahom. Prisutnost, dah i tjelesna svijest kao temelj prakse.",
    },
    blog: {
      title: "Blog — zapisi o disanju i praksi",
      description:
        "Zapisi o tome kako dah, ritam tijela i praksa mijenjaju unutarnji ugođaj iz kojeg živimo. Praksa usred stvarnog života.",
    },
    events: {
      title: "Događaji i radionice",
      description:
        "Radionice, intenzivi i satovi Ashtanga joge i rada s dahom. Pronađi praksu koja ti odgovara — za sve razine, uključujući početnike.",
    },
    freeContent: {
      title: "Besplatni vodiči i materijali",
      description:
        "Besplatni PDF vodiči za tvoju praksu — osnove Ashtanga joge, disanje i samostalna praksa. Preuzmi i započni.",
    },
    shop: {
      title: "Trgovina",
      description:
        "Online mentorski paketi i pomagala za praksu joge — odabrano za podršku tvojoj svakodnevnoj praksi.",
    },
    practice: {
      title: "Vježbe disanja",
      description:
        "Besplatne vođene vježbe disanja: ritam udaha i izdaha za smireni um i plank s brojanjem udaha za snagu i fokus.",
    },
    contact: {
      title: "Kontakt",
      description:
        "Imaš pitanje o programima, satovima ili suradnji? Piši Martini Briški — odgovor obično stiže unutar 72 sata.",
    },
    breathingCircle: {
      title: "Ritam disanja za smireni um",
      description:
        "Vođena vježba disanja: prati krug i uskladi udah i izdah. Nekoliko minuta za smireni um — besplatno, bez prijave.",
    },
    breathTimer: {
      title: "Plank s brojanjem udaha",
      description:
        "Vježba snage i fokusa: drži plank 60 sekundi uz brojanje udaha. Besplatna vođena vježba.",
    },
    audioPractice: {
      title: "Opuštanje — vođena praksa (9 min)",
      description:
        "Devet minuta vođenog opuštanja (shavasana) s Martinom Briški. Besplatna audio praksa za kraj dana ili nakon vježbanja.",
    },
  },
  homepage: {
    goToPractice: "Isprobaj vježbu",
    viewEvents: "Pogledaj događanja",
  },
};

export type Dictionary = typeof hr;
export default hr;
