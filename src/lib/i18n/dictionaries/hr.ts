const hr = {
  nav: {
    blog: "Blog",
    about: "O meni",
    programs: "Programi",
    practice: "Vježbe",
    events: "Događanja",
    b2b: "B2B",
    shop: "Trgovina",
    freeContent: "Besplatan sadržaj",
    menu: "Izbornik",
    close: "Zatvori",
    cta: "Piši mi",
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
    b2b: {
      title: "B2B suradnja — disanje i joga za tvrtke",
      description:
        "Radionice disanja, joga za zaposlene i team building programi s Martinom Briški. Pogledajte Book s ponudom i cjenikom za tvrtke.",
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
  pages: {
    practice: {
      title:
        "Pronađi svoj ritam i osjeti kako dah oblikuje tvoju snagu i prisutnost.",
      text: "Dvije vježbe disanja stoje pred tobom. Prva vježba te vodi kroz ritam udaha i izdaha uz animaciju koja ti pomaže da se sinkroniziraš. Druga vježba plank s brojanjem udaha gradi tvoju snagu i fokus. Odaberi svoju vježbu i započni.",
      backToIntro: "← Natrag na uvod",
      infoAbout: "Info o vježbi:",
    },
    breathingCircle: {
      practice: "vježbe",
      label: "disanje",
      inhale: "udah",
      exhale: "izdah",
      introLine1: "TVOJ DAH",
      introLine2: "TVOJ RITAM",
      introLine3: "TVOJ PROSTOR",
    },
    breathTimer: {
      practice: "vježbe",
      label: "plank",
      seconds: "sekundi",
      start: "započni",
      again: "ponovi",
      done: "bravo!",
      next: "sljedeći korak",
    },
    audioPractice: {
      title: "Opuštanje",
      subtitle: "9 min · vođena praksa",
    },
    events: {
      label: "Događanja i termini",
      title: "Pronađi praksu koja ti odgovara",
      empty: "Trenutno nema događanja.",
      viewCalendar: "Pogledaj kalendar",
      showAll: "Prikaži sve",
      apply: "Prijavi se",
      noEventsOnDate: "Nema događanja na ovaj datum.",
      loadMore: "Učitaj više",
      days: "dana",
      prevMonth: "prethodni mjesec",
      nextMonth: "sljedeći mjesec",
      months:
        "Siječanj, Veljača, Ožujak, Travanj, Svibanj, Lipanj, Srpanj, Kolovoz, Rujan, Listopad, Studeni, Prosinac",
      weekdays: "Pon, Uto, Sri, Čet, Pet, Sub, Ned",
      allEvents: "Sva događanja",
      applyTitle: "Prijavi se na ovo događanje",
    },
    program: {
      stepsTitle: "Kako izgleda program",
      ctaTitle: "Zanima te ovaj program?",
      ctaText:
        "Piši mi ako imaš pitanje, želiš se prijaviti ili saznati kada se program održava.",
      ctaButton: "Piši mi",
    },
    about: {
      approachLink: "Moj pristup i stručni put",
      programsLabel: "Istraži programe",
      programsTitle:
        "Saznaj više o programima i odaberi ono što ti najviše odgovara.",
      cvLabel: "Želiš upoznati moj put podučavanja?",
      cvTitle:
        "Ovdje možeš vidjeti edukacije, učitelje i iskustva koji su oblikovali moj pristup praksi i podučavanju.",
      cvButton: "Upoznaj moj stručni put",
    },
    testimonials: {
      title: "Iskustva polaznika",
      subtitle: "ono što ljudi kažu",
      previous: "Prethodno",
      next: "Sljedeće",
    },
    blogPost: {
      back: "Sve objave",
      authorRole: "Instruktorica joge i disanja",
      related: "Još za pročitati",
    },
    shop: {
      label: "Trgovina",
      defaultTitle: "Oprema za tvoju praksu",
      empty: "Trenutno nema proizvoda.",
      view: "Pogledaj",
      back: "Natrag u trgovinu",
      fromShop: "Iz trgovine",
      related: "Moglo bi ti se svidjeti",
    },
    b2b: {
      label: "B2B",
      title: "Disanje i joga za vaš tim",
      intro:
        "Radionice disanja, joga i programi za tvrtke koje žele mirniji, fokusiraniji i zdraviji tim. Prilagođeno vašem prostoru, rasporedu i ljudima — u uredu, online ili na team buildingu.",
      openBook: "Otvori Book",
      talk: "Razgovarajmo o suradnji",
      offersTitle: "Što nudim tvrtkama",
      offer1Title: "Radionice disanja",
      offer1Text:
        "Kratke, praktične radionice o disanju za manje stresa i bolji fokus. Bez prethodnog iskustva i bez posebne opreme.",
      offer2Title: "Joga za zaposlene",
      offer2Text:
        "Redoviti satovi u vašem prostoru ili online, prilagođeni svim razinama — od potpunih početnika do onih s iskustvom.",
      offer3Title: "Team building i retreati",
      offer3Text:
        "Jednodnevni ili višednevni programi pokreta, daha i odmora koji tim povezuju na drugačiji način.",
      stepsTitle: "Kako izgleda suradnja",
      step1Title: "Upoznavanje",
      step1Text: "Kratak razgovor o vašem timu, potrebama i ciljevima.",
      step2Title: "Prijedlog",
      step2Text: "Program, termini i cijena po mjeri vaše tvrtke.",
      step3Title: "Provedba",
      step3Text: "Radionice ili satovi uživo ili online, uz praćenje i prilagodbe.",
      ctaTitle: "Zanima vas suradnja?",
      ctaText:
        "Otvorite Book s cijelom ponudom i cjenikom ili mi pošaljite upit — odgovaram u roku 1–2 dana.",
    },
    contact: {
      label: "Kontakt",
      heading: "Piši mi!",
      text: "Ako imaš pitanje, želiš više detalja o programima ili te zanima suradnja — ispuni formu ili piši direktno na",
      note: "Na poruke se trudim odgovoriti unutar 72 sata. Ako u tom periodu ne dobiješ odgovor, velike su šanse da nisam primila tvoju poruku ili e-mail i molim te da ga pošalješ ponovno.",
    },
    freeContent: {
      label: "Besplatan sadržaj",
      title: "Vodiči i materijali za tvoju praksu",
      defaultText:
        "Preuzmi besplatne PDF vodiče — za disanje, praksu kod kuće i početak s jogom.",
      empty: "Trenutno nema dostupnog sadržaja.",
      more: "Saznaj više",
      back: "Sav besplatan sadržaj",
    },
  },
  homepage: {
    goToPractice: "Isprobaj vježbu",
    viewEvents: "Pogledaj događanja",
  },
};

export type Dictionary = typeof hr;
export default hr;
