import type { Dictionary } from "./hr";

const en: Dictionary = {
  nav: {
    blog: "Blog",
    about: "About",
    programs: "Programs",
    practice: "Practice",
    events: "Events",
    shop: "Shop",
    freeContent: "Free content",
    menu: "Menu",
    close: "Close",
    cta: "Get in touch",
    contact: "Contact",
    openSubmenu: "Open submenu",
    closeSubmenu: "Close submenu",
    practiceItems: {
      breathTimer: "Plank",
      breathingCircle: "Breathing rhythm for a calm mind",
    },
  },
  footer: {
    programs: "Programs",
    pages: "Pages",
    backToTop: "Back to top",
    privacy: "Privacy policy",
  },
  home: {
    label: "Blog",
    title: "Notes on breathing and practice",
    photoCredit: "Photo credits: Katja Bidovec and Arne Hodalič",
    filterAll: "All",
    noPosts: "There are no posts yet.",
    readMore: "Read more →",
    loadMore: "Load more",
    newsletterLabel: "Newsletter",
    newsletterTitle: "Stay connected with the practice",
    newsletterText:
      "News, upcoming sessions and free guides — once a month.",
    firstNamePlaceholder: "First name",
    lastNamePlaceholder: "Last name",
    emailPlaceholder: "your@email.com",
    subscribe: "Subscribe",
    subscribing: "Subscribing…",
    subscribed: "Thanks for subscribing!",
  },
  forms: {
    privacyNotice: {
      before: "By submitting this form you confirm that you have read the ",
      link: "Privacy Policy",
      after: ".",
    },
    invalidEmail: "Enter a valid email address",
    nameRequired: "Please enter your first and last name",
    botCheckFailed: "Verification failed. Please try again.",
    enterName: "Please enter your name",
    enterFirstName: "Please enter your first name",
    enterLastName: "Please enter your last name",
    enterMessage: "Please enter a message",
    enterPhone: "Please enter your phone number",
    enterAddress: "Please enter a shipping address",
    consentRequired:
      "Please confirm you agree to your data being stored before placing the order",
    productUnavailable: "This product is no longer available",
    eventUnavailable: "This event is no longer available",
    contentUnavailable: "This content is no longer available",
    sending: "Sending…",
    newsletterOptIn:
      "I'd like to receive the newsletter with news, programs and free content (unsubscribe anytime).",
    name: "Name",
    email: "Email",
    phone: "Phone",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "your@email.com",
    messagePlaceholder: "Write your message...",
    contact: {
      topic: "Topic",
      topics: [
        { value: "Opće pitanje", label: "General question" },
        { value: "Programi i sati", label: "Programs and classes" },
        { value: "Privatni mentorski", label: "Private mentoring" },
        { value: "Suradnja", label: "Collaboration" },
      ],
      submit: "Send message",
      successTitle: "Thank you for your message!",
      successText: "I'll get back to you as soon as I can, usually within 1–2 days.",
    },
    programPdf: {
      button: "Download PDF ↓",
      title: "Download the program guide",
      intro: "Enter your details and get the PDF right away.",
      submit: "Download PDF",
      ready: "Thank you! Your PDF is ready.",
      download: "Download PDF ↓",
      close: "Close",
    },
    ebook: {
      intro: "Enter your details to download",
      firstName: "First name",
      lastName: "Last name",
      submit: "Download the free guide",
      download: "Download PDF ↓",
    },
    event: {
      submit: "Apply",
      successTitle: "Thank you for applying!",
      successText: "We'll get back to you soon.",
    },
    order: {
      buy: "Buy",
      close: "Close",
      titleWithProduct: "Order:",
      title: "Order this product",
      phoneOptional: "Phone (optional)",
      quantity: "Quantity",
      address: "Shipping address",
      addressPlaceholder: "Street and house number",
      postalCode: "Postal code",
      city: "City",
      country: "Country",
      countryDefault: "Croatia",
      note: "Note (optional)",
      notePlaceholder: "E.g. preferred colour or size",
      consent:
        "I agree that my data will be stored and used solely to process this order.",
      submit: "Order",
      successTitle: "Thank you for your order!",
      successText: "We'll be in touch soon with payment and delivery details.",
    },
  },
  map: {
    title: "Studio location",
    show: "Show map",
    notice:
      "The map is loaded from Google Maps, which may set cookies and process your IP address.",
    openInMaps: "Open in Google Maps ↗",
  },
  seo: {
    home: {
      title: "Martina Briški — Ashtanga yoga, breath and mentoring",
      description:
        "Ashtanga yoga, breathwork and mentoring programs with Martina Briški. A practice that can exist in the middle of real life — in a Zagreb studio and online.",
    },
    about: {
      title: "About",
      description:
        "Meet Martina Briški — Ashtanga yoga and breathwork teacher. Presence, breath and body awareness as the foundation of practice.",
    },
    blog: {
      title: "Blog — notes on breath and practice",
      description:
        "Notes on how breath, the body's rhythm and practice change the inner state we live from. Practice in the middle of real life.",
    },
    events: {
      title: "Events and workshops",
      description:
        "Ashtanga yoga and breathwork workshops, intensives and classes. Find the practice that suits you — all levels, including beginners.",
    },
    freeContent: {
      title: "Free guides and materials",
      description:
        "Free PDF guides for your practice — Ashtanga yoga basics, breathing and self-practice. Download and get started.",
    },
    shop: {
      title: "Shop",
      description:
        "Online mentoring packages and yoga practice props — chosen to support your everyday practice.",
    },
    practice: {
      title: "Breathing exercises",
      description:
        "Free guided breathing exercises: an inhale-exhale rhythm for a calm mind and a breath-counted plank for strength and focus.",
    },
    contact: {
      title: "Contact",
      description:
        "Have a question about programs, classes or collaboration? Write to Martina Briški — replies usually arrive within 72 hours.",
    },
    breathingCircle: {
      title: "Breathing rhythm for a calm mind",
      description:
        "Guided breathing exercise: follow the circle and match your inhale and exhale. A few minutes for a calm mind — free, no sign-up.",
    },
    breathTimer: {
      title: "Breath-counted plank",
      description:
        "A strength and focus exercise: hold a plank for 60 seconds while counting breaths. Free guided exercise.",
    },
    audioPractice: {
      title: "Relaxation — guided practice (9 min)",
      description:
        "Nine minutes of guided relaxation (shavasana) with Martina Briški. Free audio practice for the end of the day or after training.",
    },
  },
  homepage: {
    goToPractice: "Try an exercise",
    viewEvents: "See events",
  },
};

export default en;
