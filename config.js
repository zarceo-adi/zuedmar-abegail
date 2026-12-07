/* ============================================================
   EDIT THIS FILE ONLY — everything on the site comes from here.
   ============================================================ */
window.WEDDING = {
  groom: "Zuedmar",
  bride: "Abegail",

  // Wedding date & time (local time).  Format: YYYY-MM-DDTHH:MM:SS
  dateISO: "2027-02-07T15:30:00",
  dateText: "02.07.2027",
  venueShort: "Joselito's Resorts and Events Place",

  story: "From schoolmates to forever — here is our journey.",

  // ---- OUR STORY timeline (photos alternate left / right; edit dates and captions freely) ----
  storyTimeline: [
    { img: "assets/story1.png", date: "08.07.2017", text: "Started as schoolmates, then reconnected as college bandmates." },
    { img: "assets/story2.png", date: "07.07.2018", text: "Friendship Days, panahong bumibisita at nakikikain pa sya." },
    { img: "assets/story3.png", date: "07.02.2020", text: "Courting Days, when our love story began. #PandemicEra ✨" },
    { img: "assets/story4.png", date: "02.07.2021", text: "Officially became a couple 💕" },
    { img: "assets/story4b.png", date: "02.28.2021", text: "Back where we both started in the ministry ⛪" },
    { img: "assets/story5.png", date: "05.31.2021", text: "Our first adventure at Calatagan, Batangas 👫" },
    { img: "assets/story6.png", date: "03.20.2023", text: "Started building dreams together. 🏠" },
    { img: "assets/story7.png", date: "01.19.2025", text: "More travel and adventures together ✈️" },
    { img: "assets/story8.png", date: "08.16.2025", text: "3/4 na, kasal nalang ang kulang 🚗" },
    { img: "assets/story9.png", date: "02.07.2026", text: "The proposal at Via Appia Tagaytay 💍" },
    { img: "assets/story10.png", date: "09.22.2026", text: "Our prenup shoot at Crosswinds Tagaytay 📸" }
  ],

  // ---- VENUE section ----
  venue: {
    address: "Sitio Matagbak, Brgy. Talon, Amadeo, Cavite",
    mapLink: "https://maps.app.goo.gl/reSvmXzhjSmf88eh6",   // the QR code and the button open this link
    // interactive map. For an exact pin: Google Maps > Share > Embed a map > copy the src="..." link and paste it here
    mapEmbed: "https://www.google.com/maps?q=Joselito%27s+Resorts+and+Events+Place+Amadeo+Cavite&output=embed",
    aerial: "assets/venue_aerial.jpg",
    photos: [
      { img: "assets/venue_garden.jpg",   title: "Garden Area",   caption: "Garden Area" },
      { img: "assets/venue_pavilion.jpg", title: "Pavilion Hall", caption: "Reception" }
    ],
    reminder: "If you are planning to commute, you may book a ride through InDrive, as it is available in the area."
  },

  // Ceremony / reception cards. Add or remove as you like.
  events: [
    {
      title: "Ceremony & Reception",
      time: "3:30 PM",
      place: "Joselito's Resorts and Events Place",
      address: "Sitio Matagbak, Brgy. Talon, Amadeo, Cavite",
      map: "https://www.google.com/maps/search/?api=1&query=Joselito%27s+Resorts+and+Events+Place"
    }
  ],
  dressCode: "Formal attire in burgundy, maroon, wine red & cream tones",


  // ---- Bible verse under the countdown ----
  verseText: "So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.",
  verseRef: "Matthew 19:6",

  // ---- Pictures shown between the sections (in order, top to bottom; they repeat if you run out) ----
  dividerPhotos: [
    "assets/photo35.jpg", "assets/photo28.jpg", "assets/photo15.jpg", "assets/photo22.jpg", "assets/photo32.jpg",
    "assets/photo11.jpg", "assets/photo24.jpg", "assets/photo8.jpg", "assets/photo40.jpg", "assets/photo16.jpg"
  ],

  // ---- THE ENTOURAGE (from assets/The Entourage.txt; add/remove groups or names freely) ----
  entourage: [
    {"title": "Officiating Minister", "names": ["Pastor Raul Aragon"]},
    {"title": "Parents", "note": "With the blessings of our beloved parents", "side": [["Mr. Zuedy Arceo", "Mrs. Marites Arceo"], ["Mr. Danilo Madredio", "Mrs. Erlinda Madredio"]]},
    {"title": "Principal Sponsors", "cols": 2, "side": [["Ptr. Rodolfo Garcia", "Engr. Rommel Mampusti", "Mr. Bien Del Rosario", "Mr. Raymonte Bienes", "Mr. David Jacobson", "Mr. Anthony Buenavista", "Mr. Jerwell Encina", "Engr. Johnny Gealon", "Mr. Randy Amparo", "Mr. Rookie Delatorre", "Mr. Rowel Elca"], ["Ptra. Amelita Garcia", "Mrs. Theresa Mampusti", "Mrs. Nenita Del Rosario", "Mrs. Arlene Ramos", "Mrs. Ginger Jacobson", "Mrs. Gerard Buenavista", "Mrs. Emily Encina", "Mrs. Anna Genovania", "Ms. Shyreene Legisma", "Mrs. Daisy Napao", "Mrs. April Mendoza"]]},
    {"title": "Best Man", "pair": true, "names": ["Zuedy Arceo, Jr."]},
    {"title": "Maid of Honor", "pair": true, "names": ["Althea Madredio"]},
    {"title": "Secondary Sponsors", "subs": [{"label": "Candle", "names": ["Mark Zyrus Arceo", "Liezel Cederia"]}, {"label": "Cord", "names": ["Jomarie Sadicon", "Samantha Narcisa"]}, {"label": "Veil", "names": ["Jedidio Mirabuna", "Caroline Arceo"]}]},
    {"title": "Groomsmen & Bridesmaids", "cols": 2, "side": [["Mark Zyrus Arceo", "Jomarie Sadicon", "Jedidio Mirabuna", "Dave Vidallon", "Jemuel Manlutac", "Ronald Genovania", "Clark Denver Obdar", "Ralph Christian Punzalan"], ["Anaissa Mae Madredio", "Samantha Narcisa", "Caroline Arceo", "Leona Mae Cervantes", "Sherina Irish Medina", "Angelica Joy Gerilla", "Shaina Eloisa Guevarra", "Liezel Cederia"]]},
    {"title": "Little Ones", "subs": [{"label": "Bible Bearer", "names": ["Jaiden Maxwell Belizario"]}, {"label": "Ring Bearer", "names": ["Khali Sabiel Cabreros"]}, {"label": "Coin Bearer", "names": ["Cain Isaiah Sulit"]}, {"label": "Flower Boys", "names": ["Adrian Jeff Olores", "Jeremiah Belizario"]}, {"label": "Flower Girl", "names": ["Rae Maddison Genovania"]}]}
  ],

  // ---- WEDDING TIMELINE (icons are cut from assets/timeline.png: assets/tl_icon1..6.png) ----
  timeline: [
    { time: "3:30 PM", title: "Arrival", icon: "assets/tl_icon1.png" },
    { time: "4:00 PM", title: "Ceremony", icon: "assets/tl_icon2.png" },
    { time: "5:30 PM", title: "Photo & Cocktail", icon: "assets/tl_icon3.png" },
    { time: "6:00 PM", title: "Reception", icon: "assets/tl_icon4.png" },
    { time: "7:30 PM", title: "Dinner", icon: "assets/tl_icon5.png" },
    { time: "9:00 PM", title: "Wedding Ends", icon: "assets/tl_icon6.png" }
  ],

  // ---- ATTIRE GUIDE (pictures are assets/attire_*.png; palette = color circles with names, edit the hex colors/names here) ----
  attireIntro: "To create our dreamy celebration, we kindly ask everyone to follow the color palette assigned to each group.",
  attireNote1: "The exact shades do not need to match perfectly. We simply ask that you stay within your assigned color family so that everything comes together beautifully.",
  attireNote2: "Please do not wear white, as this color is reserved for the bride.",
  attire: [
    { title: "Parents",
      lines: ["Mother: Long Old Rose Gown", "Father: Old Rose Barong Tagalog with Black Pants"],
      image: "assets/attire_parents.png",
      figWidth: "70%",
      palette: [{ name: "Old Rose", color: "#c27c88" }, { name: "Black", color: "#1f1f22" }] },
    { title: "Principal Sponsors",
      lines: ["Ladies: Long champagne/beige/cream gown", "Gents: Barong Tagalog with Black Pants"],
      image: "assets/attire_principal.png",
      palette: [{ name: "Beige", color: "#dcbb96" }, { name: "Champagne", color: "#f8dcb9" }, { name: "Cream", color: "#fbf0d6" }] },
    { title: "Entourage",
      lines: ["Best Man: Burgundy Suits with Black Polo and Burgundy Tie","Groomsmen: Burgundy Suits with Black Polo and Black Tie", "Maid of Honor & Bridesmaid: Long Burgundy Gown"],
      image: "assets/attire_entourage2.png",
      palette: [{ name: "Burgundy", color: "#800424" }, { name: "Maroon", color: "#590216" }, { name: "Deep Red", color: "#8a010b" }] },
    { title: "Guest",
      lines: ["Ladies: Dress or Cocktail Dress", "Gents: Long-Sleeve Buttoned Polo & Formal Slacks"],
      image: "assets/attire_guest.png",
      palette: [{ name: "Dusty Pink", color: "#e5abb4" }, { name: "Old Rose", color: "#c27c88" }, { name: "Cream", color: "#fdeed3" }, { name: "Olive Green", color: "#777f46" }, { name: "Pastel Green", color: "#b4c79e" }] },
    { title: "Little Ones",
      lines: ["Girls: Burgundy Tulle Dress", "Boys: White Long-Sleeve Shirt with Burgundy Bow Tie, Suspenders & Trousers"],
      image: "assets/attire_little.png",
      figWidth: "64%",   // picture size inside its column (100% = full width); lower = smaller
      palette: [{ name: "Burgundy", color: "#740c18" }, { name: "White", color: "#fbf8f3" }] }

  ],

  // ---- GIFT GUIDE (QR codes are cut from assets/BPI.png and assets/GCASH.png) ----
  giftNote: "With all that we have, we are truly blessed.\nYour love, laughter, and presence on our wedding day are the greatest gifts of all. However, if you wish to give a gift, a monetary contribution toward our new life together would be greatly appreciated.\nThank you for your love and generosity! \uD83E\uDD0D",
  gifts: [
    { label: "BPI",   qr: "assets/gift_bpi_qr.png" },
    { label: "GCASH", qr: "assets/gift_gcash_qr.png" }
  ],

  // ---- FAQS (use \n inside an answer for a line break) ----
  faqs: [
    { q: "Can I bring a plus one?", a: "We have thoughtfully planned an intimate celebration, and each seat has been carefully reserved. We kindly ask that only the guests whose names appear on the invitation join us. We are sincerely grateful for your understanding and for honoring this request." },
    { q: "Is parking available?", a: "Yes! Complimentary parking is available at the venue." },
    { q: "How do I RSVP?", a: "Kindly confirm your attendance by the date indicated on your invitation or through our wedding website." },
    { q: "Is RSVP required?", a: "Yes. We need to provide our venue our final guest count by a certain date, so kindly don't skip your RSVP. It will help us plan smoothly." },
    { q: "What time should we arrive?", a: "The ceremony will strictly start at 4:00 PM.\nWe kindly ask that you arrive at the church and be seated on or before 3:30 PM." },
    { q: "What is the dress code?", a: "Please see the Attire Guide above." }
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

  // ---- GALLERY collage (layout from assets/gallery_ref.png). Each row: h = row height, w = width of each photo.
  //      Photos touch each other (no gaps). Change the photo file names to swap pictures. ----
  gallery: [
    { h: 190, items: [{ img: "assets/photo32.jpg", w: 176 }, { img: "assets/photo28.jpg", w: 307 }] },
    { h: 181, items: [{ img: "assets/photo24.jpg", w: 300 }, { img: "assets/photo22.jpg", w: 183 }] },
    { h: 166, items: [{ img: "assets/photo23.jpg", w: 120 }, { img: "assets/photo34.JPG", w: 244 }, { img: "assets/photo8.jpg", w: 119 }] },
    { h: 181, items: [{ img: "assets/photo14.jpg", w: 172 }, { img: "assets/photo16.jpg", w: 311 }] },
    { h: 168, items: [{ img: "assets/photo10.jpg", w: 294 }, { img: "assets/photo26.jpg", w: 189 }] },
    { h: 166, items: [{ img: "assets/photo31.JPG", w: 130 }, { img: "assets/photo36.JPG", w: 220 }, { img: "assets/photo11.jpg", w: 133 }] },
    { h: 176, items: [{ img: "assets/photo17.jpg", w: 303 }, { img: "assets/photo33.JPG", w: 180 }] },
    { h: 181, items: [{ img: "assets/photo2.jpg", w: 172 }, { img: "assets/photo3.jpg", w: 311 }] }
  ],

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
  video: { youtube: "7sI0Z3-5dH8", file: "", poster: "assets/photo2.jpg" },

  // Envelope opening video (assets/envelope_opening_5s.mp4). Set envelopeSound:false to mute its own audio.
  envelopeSound: false,
  envelopeCut: 0,     // seconds of the video to play (0 = play all 5 s)
  envelopeHold: 3,    // seconds to pause on the last frame before the doors split

  // Background music file (put your mp3 in assets/). Leave "" for none.
  music: "assets/music.mp3",

  // RSVP: guests' answers are saved to a Google Sheet through a Google Apps Script web app.
  // Setup steps: assets/RSVP_SETUP.txt  ->  paste the "Web app URL" into scriptUrl.
  rsvp: { scriptUrl: "https://script.google.com/macros/s/AKfycbxyugtW0xC4qROuzb7Y6wnXLNOgtlyVEKGmoPmkqYZ8zXedwIotyWgiwCyPT_6fNfzi/exec", deadline: "January 07, 2027" },
  rsvpNote: "We have reserved a seat especially for you. Kindly let us know if you will be joining us as we celebrate our wedding day.",
  rsvpNote2: "Please confirm your attendance below.",

  // ---- FOOTER ----
  footerNote: "With love and gratitude, we can't wait to celebrate our special day with you.",
  snapTitle: "Snap & Share",
  snapLine1: "Help us capture the love! \u2661",
  snapLine2: "Tag your photos & stories using:",
  hashtag: "#ABEautifulBeginningWithZUED"
};
