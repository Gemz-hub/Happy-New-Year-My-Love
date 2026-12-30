/* ==========================================================================
   PERSONALIZATION CONFIGURATION
   Edit ONLY this section to customize names, messages, photos, and music.
   No HTML changes required!
   ========================================================================== */
const LETTER_CONFIG = {
  // Names & Hero Copy
  recipientName: "My Love",
  senderName: "Your Beloved Darling",
  heroLine1: "Happy New Year",
  heroLine2: "My Bebiii",
  heroSubtitle: "For my bebiii",
  heroHint: "You have a letter!",
  heroOpenText: "Open Me",

  // Scene 2: Four Interactive Envelopes (each opens a scalloped lace heart note!)
  chooseTitle: "Choose One",
  notes: [
    {
      title: "Note I",
      tilt: "left",
      message:
        "Thank you for being patient with me, especially during the quiet and busy days when love is felt in the gentlest ways."
    },
    {
      title: "Note II",
      tilt: "right",
      message:
        "I'm grateful for every little effort you make just to see me smile and remind me that I am always deeply loved."
    },
    {
      title: "Note III",
      tilt: "left",
      message:
        "Thank you for always making me feel safe, heard, and understood — even when miles try to keep us apart."
    },
    {
      title: "Note IV",
      tilt: "right",
      message:
        "Thank you for choosing to stay, grow, and dream ahead with me. Falling for you is still my favorite part of every year."
    }
  ],

  // Scene 3: Long Scrapbook Love Letter
  letterBannerTitle: "Happy New Year",
  dateLabel: "December 29, 2026",
  bouquetCaption: "For You",
  openingMessage: "Dearest my loveee,",
  paragraphs: [
    "As this year gently turns toward the next, I find myself looking back on every little memory we kept together. From the smallest laughs to the late-night conversations, every moment felt brighter simply because you were in it.",
    "Thank you for everything my loveee specially during the days i was on my lowest point you'll always be there. Even from a distance, your heart still feels like my home. Thank you for being such a great partner/girlfriend/second mother. Thank you for loving me in ways both big and softly unspoken.",
    "I tucked these petals, notes, and quiet promises into this little keepsake so whenever you miss me or need a gentle smile, you can open it and remember how deeply you are cherished.",
    "If there is one thing I choose to carry into the new year, it is still you — every sunrise, every tiny adventure, and every chapter still waiting for us ahead."
  ],
  closingMessage: "With all the love in my heart,",
  postscript: "P.S. I smiled the whole time making this for you.",

  // Scene 4: Keepsake Locket Finale
  finaleHeadline: "Happy New Year\nOnce Again My Bebiii",
  finaleQuote: "Every chapter with you is my favorite one to keep.",
  receiptTitle: "OUR MOMENTS",
  receiptSubtitle: "EDITION 2026",
  receiptItems: [
    { label: "Late-night calls", value: "∞" },
    { label: "Shared laughs", value: "10,000+" },
    { label: "Times I missed you", value: "Always:((" },
    { label: "Favorite person", value: "Always You <3" }
  ],

  // Optional Photo URLs (leave empty "" for charming monogram / floral fallbacks)
  photos: {
    polaroidLeft1: "./IMG_0288_20250507_150230_3600.jpeg",
    polaroidLeft2: "./IMG_20260413_182836_037.jpg",
    portraitCenter: "./received_961381572418433.jpeg",
    clipboardPhoto: "./IMG_20260621_193406_943.jpg",
    locketLeft: "./IMG_20260218_154140_352 - Copy.jpg",
    locketRight: "./IMG_20260218_154140_493.jpg",
    memPhoto1: "./photo1.jpg",
    memPhoto2: "./photo2.jpg",
    stampPhoto: "./IMG_20250322_130046_475.jpg"
  },

  // Optional Monogram Initials for Locket / Oval Frame when no photo URL is set
  monogramLeft: "Y",
  monogramRight: "M",

  // Typewriter animation pacing (milliseconds)
  typewriter: {
    baseDelay: 28,
    commaPause: 150,
    sentencePause: 320,
    paragraphPause: 380,
    noteDelay: 24
  },

  // Background music (starts automatically when opening the site;
  // if blocked by browser autoplay policy, begins on the very first tap/click)
  audio: {
    src: "./Silent Sanctuary - 14 (Lyrics).mp3",
    title: "14",
    artist: "Silent Sanctuary",
    volume: 0.4,
    autoplay: true
  },

  };

/* ==========================================================================
   Procedural Botanical Pink & White Peony SVG Builder
   Produces crisp, multi-layered watercolor-style peonies, white blossoms,
   rosebuds, and sage-green leaves with zero external image dependencies.
   ========================================================================== */
const PeonyArt = (function () {
  let uidCounter = 0;

  function makeGradDefs(idPrefix) {
    return (
      '<defs>' +
      `<radialGradient id="${idPrefix}-pinkOuter" cx="50%" cy="62%" r="60%">` +
      '<stop offset="0%" stop-color="#f7b7c6"/>' +
      '<stop offset="58%" stop-color="#fbd2dc"/>' +
      '<stop offset="100%" stop-color="#fff2f5"/>' +
      '</radialGradient>' +
      `<radialGradient id="${idPrefix}-pinkMid" cx="50%" cy="65%" r="58%">` +
      '<stop offset="0%" stop-color="#dc758e"/>' +
      '<stop offset="55%" stop-color="#f0a8ba"/>' +
      '<stop offset="100%" stop-color="#fce1e8"/>' +
      '</radialGradient>' +
      `<radialGradient id="${idPrefix}-pinkCore" cx="50%" cy="60%" r="60%">` +
      '<stop offset="0%" stop-color="#b94f6a"/>' +
      '<stop offset="60%" stop-color="#de8298"/>' +
      '<stop offset="100%" stop-color="#f6c1ce"/>' +
      '</radialGradient>' +
      `<radialGradient id="${idPrefix}-ivory" cx="50%" cy="60%" r="62%">` +
      '<stop offset="0%" stop-color="#f3d6dc"/>' +
      '<stop offset="55%" stop-color="#fff7f5"/>' +
      '<stop offset="100%" stop-color="#ffffff"/>' +
      '</radialGradient>' +
      `<linearGradient id="${idPrefix}-leaf" x1="0%" y1="0%" x2="100%" y2="100%">` +
      '<stop offset="0%" stop-color="#9cb69f"/>' +
      '<stop offset="60%" stop-color="#76947b"/>' +
      '<stop offset="100%" stop-color="#5a765f"/>' +
      '</linearGradient>' +
      `<linearGradient id="${idPrefix}-leafLight" x1="0%" y1="100%" x2="100%" y2="0%">` +
      '<stop offset="0%" stop-color="#87a68b"/>' +
      '<stop offset="100%" stop-color="#bdd1bd"/>' +
      '</linearGradient>' +
      '</defs>'
    );
  }

  function leaf(cx, cy, angle, scale, fill) {
    return (
      `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})">` +
      `<path d="M0 0 C-14 -18 -16 -46 0 -64 C16 -46 14 -18 0 0 Z" fill="${fill}" opacity="0.92"/>` +
      '<path d="M0 -4 L0 -54" stroke="rgba(255,255,255,0.42)" stroke-width="1.4" fill="none"/>' +
      '</g>'
    );
  }

  function blossom(cx, cy, scale, idPrefix, variant) {
    const outerFill = variant === "white" ? `url(#${idPrefix}-ivory)` : `url(#${idPrefix}-pinkOuter)`;
    const midFill = variant === "white" ? `url(#${idPrefix}-pinkOuter)` : `url(#${idPrefix}-pinkMid)`;
    const coreFill = variant === "white" ? `url(#${idPrefix}-pinkMid)` : `url(#${idPrefix}-pinkCore)`;

    let svg = `<g transform="translate(${cx} ${cy}) scale(${scale})">`;
    // Outer ring of ruffled peony petals
    const outerCount = 8;
    for (let i = 0; i < outerCount; i++) {
      const a = (360 / outerCount) * i + (i % 2 ? 4 : -4);
      svg += `<path transform="rotate(${a})" d="M0 0 C-22 -12 -30 -44 0 -52 C30 -44 22 -12 0 0 Z" fill="${outerFill}" stroke="rgba(204,132,150,0.22)" stroke-width="0.9"/>`;
    }
    // Middle cupped petals
    const midCount = 7;
    for (let i = 0; i < midCount; i++) {
      const a = (360 / midCount) * i + 22;
      svg += `<path transform="rotate(${a})" d="M0 2 C-18 -10 -22 -32 0 -38 C22 -32 18 -10 0 2 Z" fill="${midFill}" stroke="rgba(190,104,126,0.2)" stroke-width="0.7"/>`;
    }
    // Inner lush center petals
    const innerCount = 6;
    for (let i = 0; i < innerCount; i++) {
      const a = (360 / innerCount) * i + 10;
      svg += `<path transform="rotate(${a})" d="M0 4 C-11 -4 -14 -20 0 -24 C14 -20 11 -4 0 4 Z" fill="${coreFill}" opacity="0.94"/>`;
    }
    // Delicate golden stamen dots
    svg += '<circle cx="0" cy="0" r="5" fill="#f3d49a" opacity="0.92"/>';
    for (let i = 0; i < 8; i++) {
      const rad = (Math.PI * 2 * i) / 8;
      svg += `<circle cx="${(Math.cos(rad) * 7.5).toFixed(1)}" cy="${(Math.sin(rad) * 7.5).toFixed(1)}" r="1.4" fill="#d49e52"/>`;
    }
    svg += "</g>";
    return svg;
  }

  function bud(cx, cy, angle, scale, idPrefix) {
    return (
      `<g transform="translate(${cx} ${cy}) rotate(${angle}) scale(${scale})">` +
      `<path d="M0 10 C-10 4 -12 -18 0 -28 C12 -18 10 4 0 10 Z" fill="url(#${idPrefix}-pinkMid)"/>` +
      '<path d="M0 12 C-8 6 -6 -6 0 -10 C6 -6 8 6 0 12 Z" fill="#6f8d74"/>' +
      "</g>"
    );
  }

  function renderSmall(idPrefix) {
    return (
      `<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">` +
      makeGradDefs(idPrefix) +
      leaf(70, 95, 0, 0.85, `url(#${idPrefix}-leaf)`) +
      leaf(50, 105, -40, 0.7, `url(#${idPrefix}-leafLight)`) +
      leaf(90, 105, 40, 0.7, `url(#${idPrefix}-leafLight)`) +
      bud(35, 60, 20, 0.7, idPrefix) +
      bud(105, 60, -20, 0.7, idPrefix) +
      blossom(35, 30, 0.8, idPrefix, "white") +
      blossom(105, 30, 0.8, idPrefix, "white") +
      blossom(70, 50, 1.0, idPrefix, "pink") +
      "</svg>"
    );
  }

  function renderBloom(idPrefix) {
    return (
      `<svg viewBox="0 0 300 220" xmlns="http://www.w3.org/2000/svg">` +
      makeGradDefs(idPrefix) +
      leaf(30, 180, 210, 1.15, `url(#${idPrefix}-leaf)`) +
      leaf(270, 180, -210, 1.15, `url(#${idPrefix}-leaf)`) +
      leaf(150, 185, 0, 1.0, `url(#${idPrefix}-leafLight)`) +
      blossom(90, 110, 1.5, idPrefix, "pink") +
      blossom(210, 110, 1.5, idPrefix, "pink") +
      blossom(150, 85, 1.7, idPrefix, "pink") +
      blossom(90, 150, 1.1, idPrefix, "pink") +
      blossom(210, 150, 1.1, idPrefix, "pink") +
      bud(150, 160, 0, 1.0, idPrefix) +
      "</svg>"
    );
  }

  function renderWreath(idPrefix) {
    let items = "";
    const count = 6;
    for (let i = 0; i < count; i++) {
      const a = (360 / count) * i + (i % 2 ? 15 : -15);
      const rad = (Math.PI / 180) * a;
      const x = Math.cos(rad) * 74;
      const y = Math.sin(rad) * 74;
      if (i % 2 === 0) {
        items += blossom(x, y, 0.85, idPrefix, i % 4 === 0 ? "white" : "pink");
      } else {
        items += bud(x, y, a, 0.85, idPrefix);
      }
    }
    for (let i = 0; i < count; i++) {
      const a = (360 / count) * i + 45;
      const rad = (Math.PI / 180) * a;
      items += leaf(Math.cos(rad) * 40, Math.sin(rad) * 40, a, 0.7, `url(#${idPrefix}-leaf)`);
    }
    return (
      `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">` +
      makeGradDefs(idPrefix) +
      items +
      "</svg>"
    );
  }

  function renderVine(idPrefix) {
    return (
      `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">` +
      makeGradDefs(idPrefix) +
      leaf(30, 130, 200, 0.9, `url(#${idPrefix}-leaf)`) +
      leaf(210, 130, -20, 0.9, `url(#${idPrefix}-leafLight)`) +
      leaf(30, 60, 180, 0.7, `url(#${idPrefix}-leafLight)`) +
      leaf(210, 60, -10, 0.7, `url(#${idPrefix}-leafLight)`) +
      bud(60, 100, -15, 0.8, idPrefix) +
      bud(180, 100, 15, 0.8, idPrefix) +
      blossom(60, 40, 0.9, idPrefix, "white") +
      blossom(180, 40, 0.9, idPrefix, "white") +
      blossom(120, 80, 1.0, idPrefix, "pink") +
      "</svg>"
    );
  }

  function render(type) {
    const p = "py" + ++uidCounter;
    if (type === "bouquet") {
      return (
        `<svg viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg">` +
        makeGradDefs(p) +
        leaf(120, 118, -76, 1.05, `url(#${p}-leaf)`) +
        leaf(86, 128, -58, 0.85, `url(#${p}-leafLight)`) +
        leaf(240, 118, 76, 1.05, `url(#${p}-leaf)`) +
        leaf(274, 128, 58, 0.85, `url(#${p}-leafLight)`) +
        leaf(160, 108, -28, 0.9, `url(#${p}-leafLight)`) +
        leaf(204, 108, 28, 0.9, `url(#${p}-leaf)`) +
        bud(60, 108, -68, 0.9, p) +
        bud(300, 108, 68, 0.9, p) +
        blossom(114, 104, 0.88, p, "white") +
        blossom(246, 104, 0.88, p, "white") +
        blossom(180, 96, 1.18, p, "pink") +
        blossom(144, 126, 0.68, p, "pink") +
        blossom(216, 126, 0.68, p, "pink") +
        "</svg>"
      );
    }
    if (type === "corner") {
      return (
        `<svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">` +
        makeGradDefs(p) +
        leaf(104, 62, 64, 1.1, `url(#${p}-leaf)`) +
        leaf(160, 44, 86, 0.92, `url(#${p}-leafLight)`) +
        leaf(54, 118, 152, 1.02, `url(#${p}-leaf)`) +
        leaf(44, 158, 168, 0.84, `url(#${p}-leafLight)`) +
        bud(198, 46, 82, 0.85, p) +
        bud(48, 192, 166, 0.82, p) +
        blossom(116, 54, 0.78, p, "white") +
        blossom(58, 122, 0.76, p, "white") +
        blossom(68, 64, 1.08, p, "pink") +
        "</svg>"
      );
    }
    if (type === "bloom") return renderBloom(p);
    if (type === "small") return renderSmall(p);
    if (type === "wreath") return renderWreath(p);
    if (type === "vine") return renderVine(p);
    // sprig
    return (
      `<svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg">` +
      makeGradDefs(p) +
      leaf(82, 82, -48, 0.85, `url(#${p}-leaf)`) +
      leaf(114, 72, 46, 0.85, `url(#${p}-leafLight)`) +
      bud(138, 48, 42, 0.75, p) +
      blossom(72, 82, 0.78, p, "white") +
      blossom(104, 90, 0.94, p, "pink") +
      "</svg>"
    );
  }

  return { render };
})();

/* ==========================================================================
   Main Interactive Application Controller
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---- DOM Elements ----
  const body = document.body;
  const flashVeil = document.getElementById("flashVeil");
  const particlesLayer = document.getElementById("particlesLayer");
  const burstLayer = document.getElementById("burstLayer");
  const toast = document.getElementById("toast");

  const scenes = {
    hero: document.getElementById("sceneHero"),
    choose: document.getElementById("sceneChoose"),
    letter: document.getElementById("sceneLetter"),
    finale: document.getElementById("sceneFinale")
  };
  const chapterDots = [...document.querySelectorAll(".chapter-dot")];

  // Scene 1
  const heroLine1 = document.getElementById("heroLine1");
  const heroLine2 = document.getElementById("heroLine2");
  const heroSubtitle = document.getElementById("heroSubtitle");
  const heroHint = document.getElementById("heroHint");
  const heroOpenText = document.getElementById("heroOpenText");
  const heroRecipient = document.getElementById("heroRecipient");
  const heroEnvelopeBtn = document.getElementById("heroEnvelopeBtn");
  const heroOpenBtn = document.getElementById("heroOpenBtn");

  // Scene 2
  const chooseTitle = document.getElementById("chooseTitle");
  const chooseProgress = document.getElementById("chooseProgress");
  const envelopeGrid = document.getElementById("envelopeGrid");
  const continueNoteBtn = document.getElementById("continueNoteBtn");
  const toLetterBtn = document.getElementById("toLetterBtn");

  // Scene 3
  const letterPageScroll = document.getElementById("letterPageScroll");
  const letterBannerTitle = document.getElementById("letterBannerTitle");
  const letterDateLabel = document.getElementById("letterDateLabel");
  const bouquetCaption = document.getElementById("bouquetCaption");
  const clipboardPhoto = document.getElementById("clipboardPhoto");
  const polaroidLeft1 = document.getElementById("polaroidLeft1");
  const polaroidLeft2 = document.getElementById("polaroidLeft2");
  const portraitFrameInner = document.getElementById("portraitFrameInner");
  const mainSalutation = document.getElementById("mainSalutation");
  const mainLetterBody = document.getElementById("mainLetterBody");
  const mainLetterClosing = document.getElementById("mainLetterClosing");
  const mainLetterSignature = document.getElementById("mainLetterSignature");
  const mainLetterPs = document.getElementById("mainLetterPs");
  const srMainLetter = document.getElementById("srMainLetter");
  const skipMainBtn = document.getElementById("skipMainBtn");
  const replayMainBtn = document.getElementById("replayMainBtn");
  const backToChooseBtn = document.getElementById("backToChooseBtn");
  const toFinaleBtn = document.getElementById("toFinaleBtn");

  // Scene 4
  const receiptTitle = document.getElementById("receiptTitle");
  const receiptSubtitle = document.getElementById("receiptSubtitle");
  const receiptList = document.getElementById("receiptList");
  const memPhoto1 = document.getElementById("memPhoto1");
  const memPhoto2 = document.getElementById("memPhoto2");
  const stampPhoto = document.getElementById("stampPhoto");
  const finaleHeadline = document.getElementById("finaleHeadline");
  const locketPhotoLeft = document.getElementById("locketPhotoLeft");
  const locketPhotoRight = document.getElementById("locketPhotoRight");
  const vinylDisc = document.getElementById("vinylDisc");
  const miniPlayBtn = document.getElementById("miniPlayBtn");
  const miniTrackTitle = document.getElementById("miniTrackTitle");
  const miniTrackArtist = document.getElementById("miniTrackArtist");
  const miniPlayerStatus = document.getElementById("miniPlayerStatus");
  const finaleQuote = document.getElementById("finaleQuote");
  const finaleSender = document.getElementById("finaleSender");
  const backToLetterBtn = document.getElementById("backToLetterBtn");
  const theEndBtn = document.getElementById("theEndBtn");

  // Music
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");
  const bgMusic = document.getElementById("bgMusic");

  // ---- State ----
  let currentScene = "hero";
  let isTransitioning = false;
  let openNoteIndex = null;
  const visitedNotes = new Set();
  let noteTypingTimer = null;
  let mainTypingTimer = null;
  let mainIsTyping = false;
  let musicPlaying = false;
  let toastTimer = null;
  let sequenceTimers = [];

  // ---- Helpers ----
  function getOpeningLine() {
    const raw = (LETTER_CONFIG.openingMessage || "").trim();
    const name = (LETTER_CONFIG.recipientName || "").trim();
    if (!raw && !name) return "";
    if (raw.includes("{name}")) {
      return raw.replace(/\{name\}/g, name || "You").replace(/\s+,/g, ",");
    }
    return raw || name + ",";
  }

  function schedule(fn, delay) {
    const id = window.setTimeout(fn, delay);
    sequenceTimers.push(id);
    return id;
  }

  function clearSequence() {
    sequenceTimers.forEach((id) => window.clearTimeout(id));
    sequenceTimers = [];
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
  }

  // ---- Scalloped Lace Heart SVG for Scene 2 Note Cards ----
  function createLaceHeartSVG() {
    return (
      '<svg class="lace-heart-svg" viewBox="0 0 360 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      // Outer scalloped eyelet lace heart silhouette
      '<path d="M180 302 C90 232 22 174 22 106 C22 50 66 18 118 18 C148 18 169 36 180 56 C191 36 212 18 242 18 C294 18 338 50 338 106 C338 174 270 232 180 302 Z" ' +
      'fill="#fffdfd" stroke="#f0cdd6" stroke-width="10" stroke-dasharray="6 9" stroke-linecap="round"/>' +
      // Crisp inner ivory heart doily
      '<path d="M180 286 C100 222 40 169 40 108 C40 60 76 34 120 34 C168 34 180 68 C192 50 212 34 240 34 C284 34 320 60 320 108 C320 169 260 222 180 286 Z" ' +
      'fill="#fffaf8" stroke="#e4b7c2" stroke-width="2" stroke-dasharray="3 5"/>' +
      '</svg>'
    );
  }

  // ---- Peony Petal & Sparkle Ambient Layer ----
  const PETAL_SVG =
    '<svg viewBox="0 0 36 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M18 30 C6 24 2 11 10 4 C14 1 22 1 26 4 C34 11 30 24 18 30 Z" fill="currentColor" opacity="0.9"/>' +
    '<path d="M18 28 C14 20 14 10 18 4" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" fill="none"/>' +
    '</svg>';

  const SPARKLE_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1L12 2z"/>' +
    '</svg>';

  const HEART_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 20.6c-.4 0-.8-.15-1.1-.43C6.1 15.84 3 12.92 3 9.2 3 6.32 5.24 4 8.05 4c1.62 0 3.16.78 3.95 2.02C12.79 4.78 14.33 4 15.95 4 18.76 4 21 6.32 21 9.2c0 3.72-3.1 6.64-7.9 10.97-.3.28-.7.43-1.1.43z"/>' +
    '</svg>';

  function seedParticles() {
    if (!particlesLayer || reducedMotionQuery.matches) return;
    particlesLayer.textContent = "";

    const isSmall = window.innerWidth < 540;
    const petalCount = isSmall ? 16 : 30;
    const sparkleCount = isSmall ? 14 : 26;
    const petalColors = ["#f6b6c5", "#fbd5de", "#fff5f7", "#eda0b3", "#f8c6d2"];
    const sparkleColors = ["#ffffff", "#f6e1c0", "#ffdbe4"];

    const frag = document.createDocumentFragment();

    for (let i = 0; i < petalCount; i++) {
      const el = document.createElement("span");
      el.className = "petal";
      el.innerHTML = PETAL_SVG;
      el.style.left = (Math.random() * 98).toFixed(2) + "%";
      el.style.color = petalColors[i % petalColors.length];
      el.style.setProperty("--pf-size", Math.round(14 + Math.random() * 14) + "px");
      el.style.setProperty("--pf-dur", (11 + Math.random() * 9).toFixed(2) + "s");
      el.style.setProperty("--pf-delay", (-Math.random() * 16).toFixed(2) + "s");
      el.style.setProperty("--pf-sway", (Math.random() * 90 - 45).toFixed(1) + "px");
      el.style.setProperty("--pf-opacity", (0.55 + Math.random() * 0.35).toFixed(2));
      el.style.setProperty("--pt-dur", (3.6 + Math.random() * 2.8).toFixed(2) + "s");
      frag.appendChild(el);
    }

    for (let i = 0; i < sparkleCount; i++) {
      const el = document.createElement("span");
      el.className = "sparkle-dot";
      el.innerHTML = SPARKLE_SVG;
      el.style.left = (Math.random() * 94 + 3).toFixed(2) + "%";
      el.style.top = (Math.random() * 92 + 4).toFixed(2) + "%";
      el.style.setProperty("--sp-color", sparkleColors[i % sparkleColors.length]);
      el.style.setProperty("--sp-size", Math.round(8 + Math.random() * 10) + "px");
      el.style.setProperty("--sp-dur", (3.2 + Math.random() * 3.8).toFixed(2) + "s");
      el.style.setProperty("--sp-delay", (-Math.random() * 6).toFixed(2) + "s");
      el.style.setProperty("--sp-opacity", (0.45 + Math.random() * 0.45).toFixed(2));
      frag.appendChild(el);
    }

    particlesLayer.appendChild(frag);
  }

  function burstFrom(originEl, count) {
    if (!burstLayer || reducedMotionQuery.matches) return;
    let ox = window.innerWidth / 2;
    let oy = window.innerHeight / 2;
    if (originEl && typeof originEl.getBoundingClientRect === "function") {
      const r = originEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        ox = r.left + r.width / 2;
        oy = r.top + r.height / 2;
      }
    }
    const colors = ["#e47e98", "#f7becb", "#ffffff", "#e5c393", "#c44d6a"];
    const total = count || 14;
    for (let i = 0; i < total; i++) {
      const el = document.createElement("span");
      el.className = "burst-item";
      const isSparkle = i % 3 === 0;
      const isPetal = i % 3 === 1;
      el.innerHTML = isSparkle ? SPARKLE_SVG : isPetal ? PETAL_SVG : HEART_SVG;
      const size = 12 + Math.random() * 11;
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.4;
      const dist = 70 + Math.random() * 115;
      el.style.left = ox.toFixed(1) + "px";
      el.style.top = oy.toFixed(1) + "px";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.color = colors[i % colors.length];
      el.style.setProperty("--bx", (Math.cos(angle) * dist).toFixed(1) + "px");
      el.style.setProperty("--by", (Math.sin(angle) * dist - 28).toFixed(1) + "px");
      el.style.setProperty("--br", (Math.random() * 60 - 30).toFixed(1) + "deg");
      el.style.setProperty("--bs", (0.8 + Math.random() * 0.45).toFixed(2));
      el.style.setProperty("--b-dur", Math.round(700 + Math.random() * 340) + "ms");
      burstLayer.appendChild(el);
      window.setTimeout(() => el.remove(), 1100);
    }
  }

  // ---- Populate Peony SVG Slots & Personalized Copy ----
  function renderPeonies() {
    document.querySelectorAll("[data-peony]").forEach((slot) => {
      slot.innerHTML = PeonyArt.render(slot.getAttribute("data-peony"));
    });
  }

  function applyPhoto(targetEl, url, fallbackHtml) {
    if (!targetEl) return;
    const clean = (url || "").trim();
    if (clean) {
      targetEl.style.backgroundImage = `url("${encodeURI(clean)}")`;
      targetEl.textContent = "";
    } else {
      targetEl.style.backgroundImage = "";
      targetEl.innerHTML = fallbackHtml;
    }
  }

  function populateConfig() {
    // Hero
    document.title = `${LETTER_CONFIG.heroLine1} ${LETTER_CONFIG.heroLine2} — ${LETTER_CONFIG.recipientName}`;
    heroLine1.textContent = LETTER_CONFIG.heroLine1;
    heroLine2.textContent = LETTER_CONFIG.heroLine2;
    heroSubtitle.textContent = LETTER_CONFIG.heroSubtitle;
    heroHint.textContent = LETTER_CONFIG.heroHint;
    heroOpenText.textContent = LETTER_CONFIG.heroOpenText;
    heroRecipient.textContent = LETTER_CONFIG.recipientName;

    // Scene 2
    chooseTitle.textContent = LETTER_CONFIG.chooseTitle;
    buildEnvelopeGrid();

    // Scene 3
    letterBannerTitle.textContent = LETTER_CONFIG.letterBannerTitle;
    letterDateLabel.textContent = LETTER_CONFIG.dateLabel;
    bouquetCaption.textContent = LETTER_CONFIG.bouquetCaption;
    applyPhoto(clipboardPhoto, LETTER_CONFIG.photos.clipboardPhoto, "");
    applyPhoto(polaroidLeft1.querySelector(".polaroid__photo"), LETTER_CONFIG.photos.polaroidLeft1, "♡");
    applyPhoto(polaroidLeft2.querySelector(".polaroid__photo"), LETTER_CONFIG.photos.polaroidLeft2, "❀");
    applyPhoto(
      portraitFrameInner,
      LETTER_CONFIG.photos.portraitCenter,
      `<span class="oval-monogram">${LETTER_CONFIG.monogramLeft} &amp; ${LETTER_CONFIG.monogramRight}</span>` +
      '<span class="oval-caption">Always Yours</span>'
    );

    const srParts = [
      LETTER_CONFIG.letterBannerTitle,
      LETTER_CONFIG.dateLabel,
      getOpeningLine(),
      ...(LETTER_CONFIG.paragraphs || []),
      LETTER_CONFIG.closingMessage,
      LETTER_CONFIG.senderName,
      LETTER_CONFIG.postscript
    ].filter(Boolean);
    srMainLetter.textContent = srParts.join(" ");

    // Scene 4
    receiptTitle.textContent = LETTER_CONFIG.receiptTitle;
    receiptSubtitle.textContent = LETTER_CONFIG.receiptSubtitle;
    receiptList.textContent = "";
    (LETTER_CONFIG.receiptItems || []).forEach((item) => {
      const li = document.createElement("li");
      const l = document.createElement("span");
      const r = document.createElement("span");
      l.textContent = item.label;
      r.textContent = item.value;
      li.appendChild(l);
      li.appendChild(r);
      receiptList.appendChild(li);
    });

    applyPhoto(memPhoto1, LETTER_CONFIG.photos.memPhoto1, "♡");
    applyPhoto(memPhoto2, LETTER_CONFIG.photos.memPhoto2, "✿");
    applyPhoto(stampPhoto, LETTER_CONFIG.photos.stampPhoto, "");
    applyPhoto(locketPhotoLeft, LETTER_CONFIG.photos.locketLeft, LETTER_CONFIG.monogramLeft);
    applyPhoto(locketPhotoRight, LETTER_CONFIG.photos.locketRight, LETTER_CONFIG.monogramRight);

    finaleHeadline.textContent = "";
    (LETTER_CONFIG.finaleHeadline || "Happy New Year\nOnce Again").split("\n").forEach((line, idx) => {
      if (idx > 0) finaleHeadline.appendChild(document.createElement("br"));
      finaleHeadline.appendChild(document.createTextNode(line));
    });
    finaleQuote.textContent = LETTER_CONFIG.finaleQuote;
    finaleSender.textContent = LETTER_CONFIG.senderName;

    // Audio
    miniTrackTitle.textContent = LETTER_CONFIG.audio.title || "Our Song";
    miniTrackArtist.textContent = LETTER_CONFIG.audio.src.trim()
      ? LETTER_CONFIG.audio.artist || "Background Music"
      : "Add audio file in script.js";
    if (LETTER_CONFIG.audio.src.trim()) {
      bgMusic.src = encodeURI(LETTER_CONFIG.audio.src.trim());
      bgMusic.volume = Math.min(1, Math.max(0, Number(LETTER_CONFIG.audio.volume) || 0.35));
    }
  }

  // ---- Build Scene 2: 2x2 Interactive Envelopes ----
  function buildEnvelopeGrid() {
    envelopeGrid.textContent = "";
    (LETTER_CONFIG.notes || []).slice(0, 4).forEach((note, index) => {
      const slot = document.createElement("div");
      slot.className = "env-slot";
      slot.setAttribute("data-index", String(index));
      slot.setAttribute("data-tilt", note.tilt === "right" ? "right" : "left");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "envelope envelope--grid";
      btn.setAttribute("aria-label", `Open envelope ${index + 1}`);
      btn.innerHTML =
        '<span class="envelope__back" aria-hidden="true"></span>' +
        '<span class="envelope__liner" aria-hidden="true"></span>' +
        '<span class="envelope__letter-peek" aria-hidden="true">' +
        '  <span class="peek-line peek-line--short"></span>' +
        '  <span class="peek-line"></span>' +
        '  <span class="peek-line peek-line--mid"></span>' +
        '</span>' +
        '<span class="envelope__flap-side envelope__flap-side--left" aria-hidden="true"></span>' +
        '<span class="envelope__flap-side envelope__flap-side--right" aria-hidden="true"></span>' +
        '<span class="envelope__flap-bottom" aria-hidden="true"></span>' +
        '<span class="wax-seal" aria-hidden="true">' +
        '  <span class="wax-seal__rim">' + HEART_SVG + '</span>' +
        '</span>' +
        '<span class="envelope__flap-top" aria-hidden="true">' +
        '  <span class="envelope__flap-top-face envelope__flap-top-face--outer"></span>' +
        '  <span class="envelope__flap-top-face envelope__flap-top-face--inner"></span>' +
        '</span>';

      const sealSvg = btn.querySelector(".wax-seal svg");
      if (sealSvg) {
        sealSvg.setAttribute("width", "19");
        sealSvg.setAttribute("height", "19");
      }

      const heartNote = document.createElement("div");
      heartNote.className = "lace-heart-note";
      heartNote.setAttribute("role", "dialog");
      heartNote.setAttribute("aria-label", note.title || `Note ${index + 1}`);
      heartNote.innerHTML =
        createLaceHeartSVG() +
        '<div class="lace-heart-content">' +
        `  <span class="lace-heart-content__num">${note.title || "Note " + (index + 1)}</span>` +
        '  <p class="lace-heart-content__text"></p>' +
        '</div>' +
        '<span class="mini-opened-badge" aria-hidden="true"></span>';

      btn.addEventListener("click", () => openGridEnvelope(index));
      heartNote.addEventListener("click", () => closeOpenGridNote());

      slot.appendChild(btn);
      slot.appendChild(heartNote);
      envelopeGrid.appendChild(slot);
    });
    updateChooseProgress();
  }

  function updateChooseProgress() {
    const total = Math.min(4, (LETTER_CONFIG.notes || []).length);
    if (visitedNotes.size === 0) {
      chooseProgress.textContent = "Tap any sealed envelope to unfold a note";
    } else if (visitedNotes.size < total) {
      chooseProgress.textContent = `${visitedNotes.size} of ${total} notes opened — pick another!`;
    } else {
      chooseProgress.textContent = "All notes opened — press NEXT for your letter!";
    }
  }

  function stopNoteTyping() {
    if (noteTypingTimer !== null) {
      window.clearTimeout(noteTypingTimer);
      noteTypingTimer = null;
    }
  }

  function typeNoteMessage(targetEl, text) {
    stopNoteTyping();
    targetEl.textContent = "";
    if (reducedMotionQuery.matches) {
      targetEl.textContent = text;
      return;
    }
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.setAttribute("aria-hidden", "true");
    targetEl.appendChild(cursor);

    let i = 0;
    const step = (LETTER_CONFIG.typewriter && LETTER_CONFIG.typewriter.noteDelay) || 24;
    function tick() {
      if (i >= text.length) {
        cursor.remove();
        return;
      }
      const ch = text.charAt(i++);
      cursor.insertAdjacentText("beforebegin", ch);
      const extra = ch === "," ? 90 : ch === "." || ch === "!" || ch === "?" ? 160 : 0;
      noteTypingTimer = window.setTimeout(tick, step + extra);
    }
    noteTypingTimer = window.setTimeout(tick, 180);
  }

  function openGridEnvelope(index) {
    if (openNoteIndex === index) return;
    clearSequence();
    closeOpenGridNote(true);

    const slot = envelopeGrid.querySelector(`[data-index="${index}"]`);
    if (!slot) return;
    const env = slot.querySelector(".envelope--grid");
    const noteTextEl = slot.querySelector(".lace-heart-content__text");
    const note = LETTER_CONFIG.notes[index];
    if (!env || !note || !noteTextEl) return;

    openNoteIndex = index;
    visitedNotes.add(index);
    slot.classList.add("is-visited");
    updateChooseProgress();

    // Multi-stage envelope flap open -> heart card pop
    env.classList.add("is-opening-seal");
    burstFrom(env, 12);

    schedule(() => env.classList.add("is-opening-flap"), 180);
    schedule(() => env.classList.add("is-opening-letter"), 420);
    schedule(() => {
      if (openNoteIndex !== index) return;
      slot.classList.add("is-open");
      scenes.choose.classList.add("has-open-note");
      continueNoteBtn.hidden = false;
      typeNoteMessage(noteTextEl, note.message);
    }, 640);
  }

  function closeOpenGridNote(silent) {
    clearSequence();
    stopNoteTyping();
    if (openNoteIndex === null) return;
    const slot = envelopeGrid.querySelector(`[data-index="${openNoteIndex}"]`);
    if (slot) {
      slot.classList.remove("is-open");
      const env = slot.querySelector(".envelope--grid");
      if (env) {
        env.classList.remove("is-opening-seal", "is-opening-flap", "is-opening-letter");
      }
    }
    openNoteIndex = null;
    scenes.choose.classList.remove("has-open-note");
    if (!silent) continueNoteBtn.hidden = true;
  }

  // ---- Scene 3 Main Typewriter ----
  function stopMainTypewriter() {
    if (mainTypingTimer !== null) {
      window.clearTimeout(mainTypingTimer);
      mainTypingTimer = null;
    }
    mainIsTyping = false;
    skipMainBtn.hidden = true;
    const c = scenes.letter.querySelector(".typing-cursor");
    if (c) c.remove();
  }

  function clearMainLetter() {
    mainSalutation.textContent = "";
    mainLetterBody.textContent = "";
    mainLetterClosing.textContent = "";
    mainLetterSignature.textContent = "";
    mainLetterPs.textContent = "";
    letterPageScroll.scrollTop = 0;
  }

  function getMainSegments() {
    const segments = [];
    const opening = getOpeningLine();
    if (opening) segments.push({ el: mainSalutation, text: opening });
    (LETTER_CONFIG.paragraphs || []).forEach((para) => {
      const cleaned = String(para || "").trim();
      if (cleaned) {
        const p = document.createElement("p");
        mainLetterBody.appendChild(p);
        segments.push({ el: p, text: cleaned });
      }
    });
    if (LETTER_CONFIG.closingMessage) {
      segments.push({ el: mainLetterClosing, text: LETTER_CONFIG.closingMessage.trim() });
    }
    if (LETTER_CONFIG.senderName) {
      segments.push({ el: mainLetterSignature, text: LETTER_CONFIG.senderName.trim() });
    }
    if (LETTER_CONFIG.postscript && LETTER_CONFIG.postscript.trim()) {
      segments.push({ el: mainLetterPs, text: LETTER_CONFIG.postscript.trim() });
    }
    return segments;
  }

  function renderFullMainLetter() {
    stopMainTypewriter();
    clearMainLetter();
    getMainSegments().forEach((seg) => { seg.el.textContent = seg.text; });
  }

  function startMainTypewriter() {
    stopMainTypewriter();
    clearMainLetter();
    if (reducedMotionQuery.matches) {
      renderFullMainLetter();
      return;
    }
    const segments = getMainSegments();
    if (!segments.length) return;

    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.setAttribute("aria-hidden", "true");
    const pace = LETTER_CONFIG.typewriter || {};
    let sIdx = 0;
    let cIdx = 0;
    mainIsTyping = true;
    skipMainBtn.hidden = false;

    function tick() {
      if (!mainIsTyping) return;
      if (sIdx >= segments.length) {
        stopMainTypewriter();
        return;
      }
      const seg = segments[sIdx];
      if (cIdx === 0) {
        seg.el.textContent = "";
        seg.el.appendChild(cursor);
      }
      const ch = seg.text.charAt(cIdx++);
      cursor.insertAdjacentText("beforebegin", ch);

      let delay = (pace.baseDelay || 28) + (Math.random() * 14 - 5);
      if (ch === "," || ch === ";" || ch === ":") delay += pace.commaPause || 150;
      else if (ch === "." || ch === "!" || ch === "?") delay += pace.sentencePause || 320;

      if (cIdx >= seg.text.length) {
        sIdx++;
        cIdx = 0;
        delay = pace.paragraphPause || 380;
      }
      mainTypingTimer = window.setTimeout(tick, Math.max(12, delay));
    }

    mainTypingTimer = window.setTimeout(tick, 320);
  }

  // ---- Scene Transition Controller (with Soft White Camera Flash) ----
  function goToScene(target, options = {}) {
    if (!scenes[target] || isTransitioning) return;
    if (currentScene === target && !options.forceReplay) return;

    isTransitioning = true;
    clearSequence();
    closeOpenGridNote();
    stopMainTypewriter();

    // Reset hero envelope animation cleanly when revisiting hero
    if (target === "hero") {
      heroEnvelopeBtn.classList.remove("is-opening-seal", "is-opening-flap", "is-opening-letter");
    }

    const useFlash = Boolean(options.flash) && !reducedMotionQuery.matches;
    const swapScene = () => {
      Object.entries(scenes).forEach(([key, el]) => {
        const active = key === target;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-hidden", String(!active));
      });
      chapterDots.forEach((dot) => {
        if (dot.getAttribute("data-go-scene") === target) {
          dot.setAttribute("aria-current", "step");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
      body.setAttribute("data-scene", target);
      currentScene = target;

      if (target === "letter") {
        startMainTypewriter();
      }
    };

    if (useFlash) {
      flashVeil.classList.add("is-flashing");
      window.setTimeout(() => {
        swapScene();
        window.setTimeout(() => {
          flashVeil.classList.remove("is-flashing");
          isTransitioning = false;
        }, 220);
      }, 280);
    } else {
      swapScene();
      window.setTimeout(() => { isTransitioning = false; }, 300);
    }
  }

  // ---- Hero Envelope Open Sequence -> Scene 2 ----
  function triggerHeroOpen() {
    if (currentScene !== "hero" || isTransitioning) return;
    clearSequence();
    heroEnvelopeBtn.classList.add("is-opening-seal");
    burstFrom(heroEnvelopeBtn, 16);

    schedule(() => heroEnvelopeBtn.classList.add("is-opening-flap"), 260);
    schedule(() => heroEnvelopeBtn.classList.add("is-opening-letter"), 620);
    schedule(() => goToScene("choose", { flash: true }), 1060);
  }

  // ---- Music Toggle (Synced across Header Button, Mini Player & Vinyl Disc) ----
  let userPausedMusic = false;
  let autoplayArmed = false;

  function disarmAutoplayUnlock() {
    if (!autoplayArmed) return;
    autoplayArmed = false;
    ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
      document.removeEventListener(evt, unlockMusicOnGesture, true);
    });
  }

  function unlockMusicOnGesture(event) {
    // Do not auto-resume if the user clicked the music toggle directly
    if (event && event.target && (musicToggle.contains(event.target) || miniPlayBtn.contains(event.target))) {
      disarmAutoplayUnlock();
      return;
    }
    if (userPausedMusic || musicPlaying) {
      disarmAutoplayUnlock();
      return;
    }
    tryStartMusic(false);
  }

  function armAutoplayUnlock() {
    if (autoplayArmed || userPausedMusic) return;
    autoplayArmed = true;
    ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
      document.addEventListener(evt, unlockMusicOnGesture, true);
    });
  }

  function updateMusicUI(playing) {
    musicPlaying = playing;
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing ? "Music On" : "Music Off";
    miniPlayBtn.setAttribute("aria-pressed", String(playing));
    miniPlayerStatus.textContent = playing ? "ON" : "OFF";
    vinylDisc.classList.toggle("is-spinning", playing);
  }

  function tryStartMusic(showError) {
    const hasSrc = Boolean(LETTER_CONFIG.audio && LETTER_CONFIG.audio.src.trim());
    if (!hasSrc) {
      updateMusicUI(false);
      if (showError) {
        showToast("Add an audio file path to LETTER_CONFIG.audio.src in script.js to enable music.");
      }
      return;
    }
    const attempt = bgMusic.play();
    if (attempt && typeof attempt.then === "function") {
      attempt
        .then(() => {
          updateMusicUI(true);
          disarmAutoplayUnlock();
        })
        .catch(() => {
          updateMusicUI(false);
          if (showError) {
            showToast("Tap again or check LETTER_CONFIG.audio.src to start the music.");
          } else {
            armAutoplayUnlock();
          }
        });
    } else {
      updateMusicUI(true);
      disarmAutoplayUnlock();
    }
  }

  function toggleMusic() {
    const hasSrc = Boolean(LETTER_CONFIG.audio && LETTER_CONFIG.audio.src.trim());
    if (!hasSrc) {
      updateMusicUI(false);
      showToast("Add an audio file path to LETTER_CONFIG.audio.src in script.js to enable music.");
      return;
    }
    if (musicPlaying) {
      userPausedMusic = true;
      disarmAutoplayUnlock();
      bgMusic.pause();
      updateMusicUI(false);
      return;
    }
    userPausedMusic = false;
    tryStartMusic(true);
  }

  // ---- Event Wiring ----
  heroEnvelopeBtn.addEventListener("click", triggerHeroOpen);
  heroOpenBtn.addEventListener("click", triggerHeroOpen);

  continueNoteBtn.addEventListener("click", () => closeOpenGridNote());
  toLetterBtn.addEventListener("click", () => goToScene("letter", { flash: true }));

  skipMainBtn.addEventListener("click", renderFullMainLetter);
  replayMainBtn.addEventListener("click", startMainTypewriter);
  backToChooseBtn.addEventListener("click", () => goToScene("choose", { flash: true }));
  toFinaleBtn.addEventListener("click", () => goToScene("finale", { flash: true }));

  backToLetterBtn.addEventListener("click", () => goToScene("letter", { flash: true, forceReplay: true }));
  theEndBtn.addEventListener("click", () => {
    visitedNotes.clear();
    envelopeGrid.querySelectorAll(".env-slot").forEach((s) => s.classList.remove("is-visited"));
    updateChooseProgress();
    goToScene("hero", { flash: true });
  });

  chapterDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = dot.getAttribute("data-go-scene");
      if (target) goToScene(target, { flash: true });
    });
  });

  musicToggle.addEventListener("click", toggleMusic);
  miniPlayBtn.addEventListener("click", toggleMusic);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && currentScene === "choose" && openNoteIndex !== null) {
      closeOpenGridNote();
    }
  });

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      if (reducedMotionQuery.matches) {
        particlesLayer.textContent = "";
        if (currentScene === "letter" && mainIsTyping) renderFullMainLetter();
      } else {
        seedParticles();
      }
    });
  }

  // ---- Deterministic PRNG for stable flower placement across visits ----
  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const gardenRand = mulberry32(20261229);

  function buildGardenLayer() {
    const layer = document.getElementById("gardenLayer");
    if (!layer) return;
    layer.textContent = "";

    if (reducedMotionQuery.matches) return;

    const isSmall = window.innerWidth < 560;
    const kinds = ["bouquet", "corner", "sprig", "bloom", "small", "wreath", "vine"];
    const counts = [
      ["bouquet", isSmall ? 4 : 6],
      ["corner", isSmall ? 4 : 5],
      ["sprig", isSmall ? 5 : 8],
      ["bloom", isSmall ? 3 : 5],
      ["small", isSmall ? 7 : 12],
      ["wreath", isSmall ? 2 : 3],
      ["vine", isSmall ? 4 : 7]
    ];
    const depthRange = { bloom: [220, 420], bouquet: [150, 320], corner: [130, 260], sprig: [80, 170], small: [46, 110], wreath: [90, 180], vine: [110, 230] };

    const frag = document.createDocumentFragment();

    counts.forEach(([kind, n]) => {
      for (let i = 0; i < n; i++) {
        const el = document.createElement("span");
        el.className = "garden-flower garden-flower--" + kind;
        el.innerHTML = PeonyArt.render(kind);
        // Some flowers hang partially off-screen for a natural overgrown edge
        let x = gardenRand() * 116 - 8; // -8% .. 108%
        let y = gardenRand() * 116 - 8;
        if (gardenRand() < 0.35) {
          // push toward an edge so it bleeds off-screen
          if (gardenRand() < 0.5) x = gardenRand() < 0.5 ? gardenRand() * 16 - 14 : 94 + gardenRand() * 16;
          else y = gardenRand() < 0.5 ? gardenRand() * 16 - 14 : 92 + gardenRand() * 16;
        }
        el.style.left = x.toFixed(2) + "%";
        el.style.top = y.toFixed(2) + "%";
        const [wMin, wMax] = depthRange[kind];
        const w = Math.round(wMin + gardenRand() * (wMax - wMin));
        el.style.width = w + "px";
        el.style.transform = "rotate(" + (gardenRand() * 360 - 180).toFixed(1) + "deg) scaleX(" + (gardenRand() < 0.5 ? -1 : 1) + ")";
        el.style.setProperty("--gf-dur", (5.5 + gardenRand() * 6).toFixed(2) + "s");
        el.style.setProperty("--gf-delay", (-gardenRand() * 8).toFixed(2) + "s");
        el.style.setProperty("--gf-opacity", (0.5 + gardenRand() * 0.4).toFixed(2));
        frag.appendChild(el);
      }
    });

    // Scattered individual petals resting around the hero envelope
    const petalAround = isSmall ? 5 : 9;
    for (let i = 0; i < petalAround; i++) {
      const el = document.createElement("span");
      el.className = "garden-petal";
      el.innerHTML = PETAL_SVG;
      el.style.color = ["#f6b6c5", "#fbd5de", "#fff5f7", "#eda0b3"][i % 4];
      el.style.left = (34 + gardenRand() * 32).toFixed(2) + "%";
      el.style.top = (30 + gardenRand() * 34).toFixed(2) + "%";
      el.style.setProperty("--gp-size", Math.round(13 + gardenRand() * 15) + "px");
      el.style.setProperty("--gp-rot", (gardenRand() * 360).toFixed(0) + "deg");
      el.style.setProperty("--gp-dur", (4.5 + gardenRand() * 4).toFixed(2) + "s");
      el.style.setProperty("--gp-delay", (-gardenRand() * 6).toFixed(2) + "s");
      frag.appendChild(el);
    }

    layer.appendChild(frag);
  }

  // ---- Initialize ----
  renderPeonies();
  populateConfig();
  seedParticles();
  buildGardenLayer();

  // Attempt automatic playback on load (falls back to first user tap if blocked by browser policy)
  if (LETTER_CONFIG.audio && LETTER_CONFIG.audio.autoplay && LETTER_CONFIG.audio.src.trim()) {
    tryStartMusic(false);
  }

  // Soft glowing motes for extra depth
  const glowMotes = document.createDocumentFragment();
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("div");
    el.className = "glow-mote";
    el.style.left = (8 + gardenRand() * 86).toFixed(2) + "%";
    el.style.top = (8 + gardenRand() * 86).toFixed(2) + "%";
    const size = 8 + gardenRand() * 12;
    el.style.width = size.toFixed(1) + "px";
    el.style.height = size.toFixed(1) + "px";
    el.style.setProperty("--gm-opacity", (0.3 + gardenRand() * 0.3).toFixed(2));
    el.style.setProperty("--gm-dur", (3 + gardenRand() * 4).toFixed(1) + "s");
    el.style.setProperty("--gm-delay", (-gardenRand() * 5).toFixed(2) + "s");
    glowMotes.appendChild(el);
  }
  document.body.appendChild(glowMotes);
})();