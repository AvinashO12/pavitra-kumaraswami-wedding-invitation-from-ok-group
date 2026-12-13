// ============================================================
//  EDIT THIS FILE ONLY — everything on the invitation comes from here.
//  Replace the sample details with your own.
// ============================================================
window.INVITE = {
  pageTitle: "Pvitra & Kumaraswami — Wedding Invitation Form OK Group",

  // Opening screen
  intro: {
    eyebrow: "With All Our Hearts",
    title: "You are invited",
    subtitle: "to celebrate with us",
    dateLine: "19 & 20 DECEMBER 2026",
    sealHint: "TAP THE SEAL TO OPEN",
    // Background image for the opening screen, e.g. "images/intro-bg.jpg" ("" = plain maroon)
    background: "images/intro-bg.jpg",
    overlay: 0.55          // 0 = no dark tint, 1 = fully dark (keeps the text readable)
  },

  // Hero
  hero: {
    // Optional background photo for the first page, e.g. "images/hero-bg.jpg" ("" = default gradient)
    background: "images/hero-bg.jpg",
    overlay: 0.55,         // dark tint over the photo so the names stay readable (0 to 1)
    blessing: "|| SHREE GANESHAYA NAMAH ||",
    invitedText: "Together with their families invite you to the wedding of",
    bride: { name: "Pavitra", details: "Pavitra B K (Spoorthi)  •  B.Sc." },
    groom: { name: "Kumaraswami", details: "Kumaraswami P M  •  M.Pharma." },
    weds: "Weds",
    dateLine: "19 & 20 DECEMBER 2026",
    venueLine: "JAVALI KALYANA MANTAPA, BUKKAMBUDHI ROAD, CHANNAGIRI"
  },

  // Families
  families: {
    kicker: "With Joyful Hearts",
    title: "With the Blessings of Our Families",
    text: "With joyful hearts, we invite you to celebrate our wedding and shower your blessings upon us.",
    bride: {
      name: "Pavitra B K", details: "B.Sc.",
      parentsLabel: "Daughter of",
      parents: "Smt. Netravati & Sri Kalleshappa B K",
      // place: "Sharma Family, Mysuru",
      photo: "images/bride.jpeg" // e.g. "images/bride.jpg" (leave empty for a decorative placeholder)
    },
    groom: {
      name: "Kumaraswami P M", details: "M.Pharma.",
      parentsLabel: "Son of",
      parents: "Smt. Pushpa P & Sri Mallikarjunayya",
      // place: "Gowda Family, Hassan",
      photo: "images/Groom.jpeg"
    },
    signoff: "With love, the Kalleshappa & Mallikarjunayya Families",
    contacts: "Kalleshappa & Mallikarjunayya Families • +91 98807 63055, +91 80506 47255"
  },

  // Events (add / remove freely)
  eventsHeading: { kicker: "Sacred Auspicious Timings", title: "Order of Celebrations" },
  events: [
    {
      tag: "Day 1 Celebration",
      title: "PRE-WEDDING RECEPTION",
      subtitle: "Pavitra Weds Kumaraswami",
      date: "Saturday, 19 December 2026",
      time: "7:30 PM onwards",
      timeNote: "Followed by grand dinner",
      photo: "images/Pavi3.jpeg"
    },
    {
      tag: "Day 2 Auspicious Union",
      title: "WEDDING MUHURTAM",
      subtitle: "Kumaraswami Weds Pavitra",
      date: "Sunday, 20 December 2026",
      time: "9:50 AM to 10:30 AM",
      timeNote: "Followed by traditional lunch",
      photo: "images/Pavi.jpeg"
    }
  ],

  // Venue
  venue: {
    kicker: "Wedding Destination",
    name: "Javali Kalyana Mantapa, Bukkambudhi Road, Channagiri",
    address: "JAVALI COMPLEX & LODGE, Channagiri Rural, Karnataka 577213",
    dressCode: "Traditional Festive Silk Attire",
    mapsUrl: "https://maps.app.goo.gl/6FVYwbJvDQscrmxd8",
    signoff: "WITH LOVE, PAVITRA & KUMARASWAMI"
  },

  // Countdown + calendar (ISO dates; local time of the venue)
  countdown: {
    kicker: "Mark Your Calendar",
    title: "Save The Date",
    text: "Counting every golden second until we celebrate our sacred union with you.",
    target: "2026-12-20T09:50:00+05:30",
    calendarYear: 2026,
    calendarMonth: 12,             // 1-12
    highlight: { 19: "•", 20: "★" },
    legend: "19 Dec: Reception • 20 Dec: Muhurtham",
    photo: "images/Pavi.jpeg"
  },

  // Add-to-calendar (.ics)
  calendarEvent: {
    title: "Pavitra & Kumaraswami Wedding",
    location: "Javali Kalyana Mantapa, Bukkambudhi Road, Channagiri, Karnataka 577213",
    description: "Reception: 19 Dec 7:30 PM. Muhurtham: 20 Dec 9:50 AM.",
    start: "20261220T033000Z",   // UTC (09:00 IST)
    end:   "20261220T063000Z"
  },

  // Photo slideshow — add your photos to /images and list them here.
  // If the list is empty, elegant placeholder slides are shown.
  gallery: {
    kicker: "Memories In Motion",
    title: "Our Love Story & Memories",
    text: "Beautiful moments captured forever. Tap a photo to view it full screen.",
    slides: [
      { src: "images/Pavi3.jpeg", title: "Timeless Elegance", caption: "A glance of forever, rooted in grace, love, and sacred devotion.", tag: "romantic" },
      { src: "images/Pavi.jpeg", title: "First Hello", caption: "Where our story quietly began.", tag: "beginnings" },
      { src: "images/hero-bg.jpg", title: "Together", caption: "Every day is better with you.", tag: "joy" }
    ]
  },

  closing: {
    quote: "Some moments become memories because of the people who share them. As we unite in marriage and step into this beautiful new chapter together, it would mean the world to have you beside us—blessing our beginning, sharing our joy, and making our celebration complete.",
    signoff: "WITH LOVE, PAVITRA & KUMARASWAMI"
  },

  // Background music: put an mp3 in /audio and set the path. Leave "" to hide the button.
  music: { src: "audio/Pavitra Weds Kumaraswami.mp3", startAt: 0 }
};