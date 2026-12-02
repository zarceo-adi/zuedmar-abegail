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
  envelopeCut: 2.5,   // play only the first 2.5 seconds of the envelope video, then split (0 = play all 5 s)
  envelopeHold: 0,    // seconds to pause on the last frame before the doors split

  // Background music file (put your mp3 in assets/). Leave "" for none.
  music: "assets/music.mp3",

  // RSVP: pick one.
  //  - email: guests' RSVP opens their email app addressed to you
  //  - formUrl: a Google Form link (guests are sent there instead)
  rsvp: { email: "you@example.com", formUrl: "", deadline: "May 12, 2027" },
  rsvpNote: "Kindly let us know by May 12, 2027 if you will be able to join us.",

  hashtag: "#ZuedmarAndAbegail"
};
