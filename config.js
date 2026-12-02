/* ============================================================
   EDIT THIS FILE ONLY — everything on the site comes from here.
   ============================================================ */
window.WEDDING = {
  groom: "Zuedmar",
  bride: "Abegail",

  // Wedding date & time (local time).  Format: YYYY-MM-DDTHH:MM:SS
  dateISO: "2027-02-07T15:30:00",
  dateText: "Sunday, February 7, 2027",
  venueShort: "Joselito's Resorts and Events Place",

  story:
    "Write your love story here in two or three sentences. Tell guests how you met, " +
    "how it grew, and why you chose forever. Replace this text in config.js.",

  // Ceremony / reception cards. Add or remove as you like.
  events: [
    {
      title: "Ceremony & Reception",
      time: "3:30 PM",
      place: "Joselito's Resorts and Events Place",
      address: "Amadeo, Cavite",
      map: "https://www.google.com/maps/search/?api=1&query=Joselito%27s+Resorts+and+Events+Place"
    }
  ],
  dressCode: "Formal attire in burgundy, blush & gold tones",


  // ---- Bible verse under the countdown ----
  verseText: "What therefore God hath joined together, let not man put asunder.",
  verseRef: "Matthew 19:6",

  // ---- Pictures shown between the sections (in order, top to bottom; they repeat if you run out) ----
  dividerPhotos: [
    "assets/photo26.jpg", "assets/photo13.jpg", "assets/photo28.jpg", "assets/photo15.jpg", "assets/photo22.jpg",
    "assets/photo30.jpg", "assets/photo11.jpg", "assets/photo25.jpg", "assets/photo8.jpg", "assets/photo1.jpg"
  ],

  // ---- THE ENTOURAGE (SAMPLE NAMES: replace with your real list; add or remove groups/names freely) ----
  entourage: [
    { title: "Parents of the Groom", names: ["Mr. Name Surname", "Mrs. Name Surname"] },
    { title: "Parents of the Bride", names: ["Mr. Name Surname", "Mrs. Name Surname"] },
    { title: "Principal Sponsors", names: ["Name Surname", "Name Surname", "Name Surname", "Name Surname"] },
    { title: "Best Man", names: ["Name Surname"] },
    { title: "Maid of Honor", names: ["Name Surname"] },
    { title: "Groomsmen", names: ["Name Surname", "Name Surname", "Name Surname"] },
    { title: "Bridesmaids", names: ["Name Surname", "Name Surname", "Name Surname"] },
    { title: "Little Ones", names: ["Ring Bearer: Name Surname", "Flower Girl: Name Surname"] }
  ],

  // ---- WEDDING TIMELINE (SAMPLE TIMES: replace with your real program) ----
  timeline: [
    { time: "2:30 PM", title: "Guest Arrival", note: "Kindly be seated before the ceremony begins." },
    { time: "3:30 PM", title: "Ceremony", note: "The exchange of vows." },
    { time: "4:30 PM", title: "Photos & Cocktails", note: "" },
    { time: "5:30 PM", title: "Reception & Dinner", note: "" },
    { time: "7:00 PM", title: "Program & Celebration", note: "" }
  ],

  // ---- ATTIRE GUIDE ----
  attireNote: "Ladies: long dresses or formal gowns. Gentlemen: barong or suit. We'd love to see you in our colors.",
  swatches: [
    { name: "Burgundy", color: "#6d1226" },
    { name: "Wine", color: "#8c1d38" },
    { name: "Blush", color: "#d9a5ae" },
    { name: "Gold", color: "#c9a45c" },
    { name: "Cream", color: "#fbf5ee" }
  ],

  // ---- GIFT GUIDE (SAMPLE: put your real details) ----
  giftNote: "Your presence at our wedding is the greatest gift of all. Should you wish to give something more, a monetary gift would be warmly appreciated as we begin our life together.",
  gifts: [
    { label: "GCash", detail: "Add your name / number here" },
    { label: "Bank Transfer", detail: "Add your bank and account details here" }
  ],

  // ---- FAQS (SAMPLE: edit the questions and answers) ----
  faqs: [
    { q: "What time should I arrive?", a: "Please arrive by 2:30 PM so you can be seated before the ceremony starts at 3:30 PM." },
    { q: "What is the dress code?", a: "Formal attire in burgundy, blush & gold tones. See the Attire Guide above." },
    { q: "Can I bring a plus one or my children?", a: "Kindly check your invitation. Seats are reserved for the guests named on it." },
    { q: "Is there parking at the venue?", a: "Yes, parking is available at the venue. Carpooling is encouraged." },
    { q: "Can I take photos during the ceremony?", a: "We'd love for you to be present with us. Our photographers will capture the moment, and we will share the photos afterward." },
    { q: "How do I RSVP?", a: "Use the RSVP form above before the deadline." }
  ],

  // Hero (first screen) slideshow. Photos crossfade every heroInterval milliseconds.
  heroPhotos: [
    "assets/photo2.jpg",
    "assets/photo15.jpg",
    "assets/photo26.jpg",
    "assets/photo5.jpg",
    "assets/photo16.jpg",
    "assets/photo20.jpg"
  ],
  heroInterval: 5000,

  // Photos for the gallery (jpg/png/webp in the assets folder). First one is also the hero background.
  photos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo5.jpg",
    "assets/photo8.jpg",
    "assets/photo11.jpg",
    "assets/photo13.jpg",
    "assets/photo16.jpg",
    "assets/photo20.jpg",
    "assets/photo22.jpg",
    "assets/photo25.jpg",
    "assets/photo28.jpg",
    "assets/photo30.jpg"
  ],

  // Prenup video. Use ONE of these:
  //   youtube: "VIDEO_ID"   (the part after v= in the YouTube link; set Unlisted if private)
  //   file:    "assets/prenup.mp4"
  video: { youtube: "", file: "", poster: "assets/photo2.jpg" },

  // Envelope opening video (assets/envelope_opening_5s.mp4). Set envelopeSound:false to mute its own audio.
  envelopeSound: false,
  envelopeCut: 0,     // seconds of the video to play (0 = play all 5 s)
  envelopeHold: 3,    // seconds to pause on the last frame before the doors split

  // Background music file (put your mp3 in assets/). Leave "" for none.
  music: "assets/music.mp3",

  // RSVP: pick one.
  //  - email: guests' RSVP opens their email app addressed to you
  //  - formUrl: a Google Form link (guests are sent there instead)
  rsvp: { email: "you@example.com", formUrl: "", deadline: "May 12, 2027" },
  rsvpNote: "Kindly let us know by May 12, 2027 if you will be able to join us.",

  hashtag: "#ZuedmarAndAbegail"
};
