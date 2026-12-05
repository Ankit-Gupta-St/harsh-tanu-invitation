"use strict";

const translations = {
  en: {
    heading: "FLIGHT TO FOREVER • MANGALAM",
    groom: "Harsh Gupta",
    ampersand: "&",
    bride: "Tanu Gupta",
    date: "01 • 03 • 2027",
    origin: "MYST",
    destination: "MNG",
    routeLabel: "Flight route from MYST to MNG",
    languageLabel: "Language",
    languageDivider: "|",
    coupleNames: "Harsh Gupta and Tanu Gupta",
    languageEnglish: "🇬🇧 EN",
    languageHindi: "🇮🇳 हिन्दी",
    musicOff: "Play the wedding music",
    musicOn: "Pause the wedding music",
    musicVolume: "Music volume",
    introSkip: "Skip intro",
    countdownLocation: "Mathura, India",
    mathura: "Mathura",
    haldi: "Haldi",
    mehendi: "Mehendi",
    invitation: "Invitation",
    openInvitation: "Open invitation",
    siteNavigation: "Website navigation",
    siteBrand: "Harsh and Tanu",
    navigationControls: "Language and music controls",
    mobileNavigation: "Mobile navigation",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    mobileMenuHeading: "Explore the invitation",
    navInvitation: "Invitation",
    navEvents: "Events",
    navCountdown: "Countdown",
    navVenue: "Venue",
    navGallery: "Gallery",
    navRsvp: "RSVP",
    quoteEyebrow: "A JOURNEY OF TWO HEARTS",
    quoteHeadingFirst: "A day to remember,",
    quoteHeadingSecond: "a love to celebrate.",
    quoteCopy: "With the blessings of our families, we invite you to join us as we begin our life together. Your love, blessings, and presence will make this celebration complete.",
    invitationEyebrow: "WITH THE BLESSINGS OF OUR FAMILIES",
    invitationHeading: "Together, we begin",
    invitationDetailFirst: "You are cordially invited to",
    invitationDetailSecond: "our wedding ceremony.",
    invitationVenueLocation: "Mathura, Uttar Pradesh",
    weddingDate: "Monday, 1 March 2027",
    weddingTime: "7:00 PM",
    eventsEyebrow: "THE CELEBRATIONS",
    eventsHeading: "A few beautiful moments",
    preWeddingLabel: "Pre-wedding celebration",
    haldiDate: "28 February 2027",
    haldiTime: "10:00 AM",
    familyResidence: "Family Residence",
    mehendiDate: "28 February 2027",
    mehendiTime: "4:00 PM",
    gardenCourtyard: "The Garden Courtyard",
    weddingEventLabel: "The wedding celebration",
    weddingCeremony: "Wedding Ceremony",
    ceremonyDate: "1 March 2027",
    ceremonyTime: "7:00 PM",
    receptionEventLabel: "An evening together",
    reception: "Reception",
    receptionTiming: "Following the Wedding Ceremony",
    countdownEyebrow: "THE JOURNEY BEGINS",
    countdownHeading: "Until we say “I do”",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    countdownMoment: "1 March 2027 · 7:00 PM",
    venueEyebrow: "THE DESTINATION",
    venueHeadingFirst: "A place to gather,",
    venueHeadingSecond: "a moment to remember.",
    getDirections: "Get directions",
    mapTitle: "Map showing Mangalam Green Resort in Mathura, Uttar Pradesh",
    galleryEyebrow: "THE SETTING",
    galleryHeading: "A glimpse of our celebration",
    galleryEntranceAlt: "The elegant entrance at Mangalam Green Resort",
    galleryEntranceCaption: "Welcome to Mangalam",
    galleryMobileEntrance: "Royal Entrance",
    galleryHallAlt: "Grand wedding hall prepared for a celebration",
    galleryHallCaption: "A night to remember",
    galleryMobileHall: "Grand Wedding Hall",
    galleryGardenAlt: "Green gardens at Mangalam Green Resort",
    galleryGardenCaption: "Among the gardens",
    galleryMobileResort: "Mangalam Green Resort",
    galleryDiningAlt: "Outdoor dining beneath the evening sky",
    galleryDiningCaption: "An evening outdoors",
    galleryMobileOutdoor: "Outdoor Lawn & Dining",
    galleryTableAlt: "An intimate dining space set for guests",
    galleryTableCaption: "Gather around the table",
    galleryMobileDiningArea: "Dining Area",
    rsvpEyebrow: "A NOTE FOR OUR GUESTS",
    rsvpHeading: "We hope you can join us",
    rsvpCopy: "Your presence will make our celebration complete. Kindly confirm your plans with the family.",
    thankYouEyebrow: "UNTIL OUR PATHS MEET",
    thankYouHeading: "Thank you for being part of our journey.",
    backToTop: "Return to the beginning"
  },
  hi: {
    heading: "सदा के लिए उड़ान • मंगलम",
    groom: "हर्ष गुप्ता",
    ampersand: "&",
    bride: "तनु गुप्ता",
    date: "01 • 03 • 2027",
    origin: "MYST",
    destination: "MNG",
    routeLabel: "MYST से MNG तक की उड़ान",
    languageLabel: "भाषा",
    languageDivider: "|",
    coupleNames: "हर्ष गुप्ता और तनु गुप्ता",
    languageEnglish: "🇬🇧 EN",
    languageHindi: "🇮🇳 हिन्दी",
    musicOff: "संगीत चलाएं",
    musicOn: "संगीत रोकें",
    musicVolume: "संगीत की आवाज़",
    introSkip: "इंट्रो छोड़ें",
    countdownLocation: "मथुरा, भारत",
    mathura: "मथुरा",
    haldi: "हल्दी",
    mehendi: "मेहंदी",
    invitation: "निमंत्रण",
    openInvitation: "Click to open invitation",
    siteNavigation: "मुख्य नेविगेशन",
    siteBrand: "Harsh and Tanu",
    navigationControls: "भाषा और संगीत नियंत्रण",
    mobileNavigation: "मोबाइल नेविगेशन",
    menuOpen: "नेविगेशन मेनू खोलें",
    menuClose: "नेविगेशन मेनू बंद करें",
    mobileMenuHeading: "निमंत्रण के खास पल",
    navInvitation: "निमंत्रण",
    navEvents: "समारोह",
    navCountdown: "उलटी गिनती",
    navVenue: "स्थान",
    navGallery: "गैलरी",
    navRsvp: "उपस्थिति की पुष्टि",
    quoteEyebrow: "दो दिलों का खूबसूरत सफ़र",
    quoteHeadingFirst: "यादगार दिन,",
    quoteHeadingSecond: "प्यार का उत्सव।",
    quoteCopy: "अपने परिवारों के आशीर्वाद के साथ, हम आपको अपने जीवन की नई शुरुआत में शामिल होने के लिए आमंत्रित करते हैं। आपका प्यार, आशीर्वाद और उपस्थिति इस उत्सव को पूर्ण बनाएगी।",
    invitationEyebrow: "अपने परिवारों के आशीर्वाद के साथ",
    invitationHeading: "हमारी नई शुरुआत",
    invitationDetailFirst: "आपको हमारे विवाह समारोह में",
    invitationDetailSecond: "सादर आमंत्रित करते हैं।",
    invitationVenueLocation: "मथुरा, उत्तर प्रदेश",
    weddingDate: "सोमवार, 1 मार्च 2027",
    weddingTime: "शाम 7:00 बजे",
    eventsEyebrow: "उत्सव के पल",
    eventsHeading: "कुछ खूबसूरत पल",
    preWeddingLabel: "विवाह-पूर्व उत्सव",
    haldiDate: "28 फ़रवरी 2027",
    haldiTime: "सुबह 10:00 बजे",
    familyResidence: "परिवार का निवास",
    mehendiDate: "28 फ़रवरी 2027",
    mehendiTime: "शाम 4:00 बजे",
    gardenCourtyard: "उद्यान का आँगन",
    weddingEventLabel: "विवाह का उत्सव",
    weddingCeremony: "विवाह समारोह",
    ceremonyDate: "1 मार्च 2027",
    ceremonyTime: "शाम 7:00 बजे",
    receptionEventLabel: "साथ मिलकर एक शाम",
    reception: "स्वागत समारोह",
    receptionTiming: "विवाह समारोह के बाद",
    countdownEyebrow: "सफ़र की शुरुआत",
    countdownHeading: "शुभ मिलन तक",
    days: "दिन",
    hours: "घंटे",
    minutes: "मिनट",
    seconds: "सेकंड",
    countdownMoment: "1 मार्च 2027 · शाम 7:00 बजे",
    venueEyebrow: "मिलन का ठिकाना",
    venueHeadingFirst: "एक साथ मिलने का स्थान,",
    venueHeadingSecond: "यादगार लम्हों के लिए।",
    getDirections: "रास्ता देखें",
    mapTitle: "मथुरा, उत्तर प्रदेश में Mangalam Green Resort का नक्शा",
    galleryEyebrow: "उत्सव का परिवेश",
    galleryHeading: "हमारे उत्सव की एक झलक",
    galleryEntranceAlt: "Mangalam Green Resort का सुंदर प्रवेश द्वार",
    galleryEntranceCaption: "Mangalam में आपका स्वागत है",
    galleryMobileEntrance: "राजसी प्रवेश द्वार",
    galleryHallAlt: "उत्सव के लिए सजा हुआ भव्य विवाह हॉल",
    galleryHallCaption: "यादगार रात",
    galleryMobileHall: "भव्य विवाह हॉल",
    galleryGardenAlt: "Mangalam Green Resort के हरे-भरे बगीचे",
    galleryGardenCaption: "बगीचों के बीच",
    galleryMobileResort: "Mangalam Green Resort",
    galleryDiningAlt: "शाम के आकाश तले खुले में भोजन",
    galleryDiningCaption: "खुले आसमान के नीचे एक शाम",
    galleryMobileOutdoor: "खुला लॉन और भोजन",
    galleryTableAlt: "मेहमानों के लिए सजा आत्मीय भोजन कक्ष",
    galleryTableCaption: "साथ बैठकर जश्न",
    galleryMobileDiningArea: "भोजन क्षेत्र",
    rsvpEyebrow: "हमारे मेहमानों के लिए एक संदेश",
    rsvpHeading: "आशा है आप हमारे साथ होंगे",
    rsvpCopy: "आपकी उपस्थिति हमारे उत्सव को पूर्ण बनाएगी  (●'◡'●)।",
    thankYouEyebrow: "जब तक हमारी राहें मिलें",
    thankYouHeading: "हमारी इस यात्रा का हिस्सा बनने के लिए धन्यवाद।",
    backToTop: "शुरुआत पर लौटें"
  }
};

const LANGUAGE_KEY = "flight-to-forever-language";
const MUSIC_KEY = "flight-to-forever-music";
const MUSIC_VOLUME_KEY = "flight-to-forever-volume";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero");
const heroBackground = document.querySelector(".hero-background");
const cinematicIntro = document.querySelector(".cinematic-intro");
const introVideo = document.querySelector(".intro-video");
const introPhoneFrame = document.querySelector(".intro-phone-frame");
const introMedia = document.querySelector(".intro-media");
const introNameReveal = document.querySelector(".intro-name-reveal");
const introSkipButton = document.querySelector(".intro-skip");
const invitationEndcard = document.querySelector(".invitation-endcard");
const invitationOpenButton = document.querySelector(".invitation-open");
const weddingContent = document.querySelector(".wedding-content");
const quoteHeading = document.querySelector("#quote-heading");
const languageSwitch = document.querySelector(".language-switch");
const siteNavigation = document.querySelector(".site-navigation");
const navigationControls = document.querySelector(".site-navigation-controls");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileNavigationPanel = document.querySelector(".mobile-navigation-panel");
const languageButtons = [...document.querySelectorAll(".language-option")];
const musicButton = document.querySelector(".music-button");
const musicControls = document.querySelector(".music-controls");
const volumeSlider = document.querySelector(".volume-slider");
const volumeValue = document.querySelector(".volume-value");
const translatedElements = [...document.querySelectorAll(".translated")];
const route = {
  origin: document.querySelector(".airport--origin"),
  destination: document.querySelector(".airport--destination"),
  track: document.querySelector(".route-track"),
  base: document.querySelector(".route-base"),
  progress: document.querySelector(".route-progress"),
  plane: document.querySelector(".route-plane-motion"),
  planeArt: document.querySelector(".route-plane-art"),
  glow: document.querySelector(".plane-glow"),
  pulse: document.querySelector(".route-pulse"),
  shimmer: document.querySelector(".route-shimmer"),
  pathLength: document.querySelector(".route-base").getTotalLength()
};

route.progress.style.strokeDasharray = String(route.pathLength);
route.progress.style.strokeDashoffset = String(route.pathLength);
route.base.style.strokeDasharray = String(route.pathLength);
route.base.style.strokeDashoffset = String(route.pathLength);

let currentLanguage = getStoredValue(LANGUAGE_KEY) === "hi" ? "hi" : "en";
let musicEnabled = getStoredValue(MUSIC_KEY) !== "off";
const storedMusicVolume = getStoredValue(MUSIC_VOLUME_KEY);
const savedMusicVolume = Number(storedMusicVolume);
let musicVolume = Number.isFinite(savedMusicVolume) && storedMusicVolume !== null
  ? Math.max(0, Math.min(100, savedMusicVolume))
  : 39;
const audio = new Audio(`assets/music/${currentLanguage === "hi" ? "hindi" : "ab"}.mp3`);
audio.preload = "auto";
audio.loop = true;
audio.volume = 0;
let musicFadeFrame = 0;
let musicTransitioning = false;
let musicAutoplayPending = false;
let musicLanguage = currentLanguage;
let languageTransition = null;
let mobileMenuOpen = false;
let globalNavigationShown = false;
let introDismissalStarted = false;
let navigationScrollFrame = 0;
let navigationScrollLockUntil = 0;
let lastNavigationScrollY = window.scrollY;
let planeScale = { x: 1, y: 1 };
const graphemeSegmenter = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
  : null;

function getStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.warn("Unable to read the saved preference.", error);
    return null;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Unable to save the preference.", error);
  }
}

function updatePlaneScale() {
  const width = Math.max(route.track.getBoundingClientRect().width, 1);
  const height = Math.max(route.track.getBoundingClientRect().height, 1);
  planeScale = {
    x: (1000 / width) * 1.475,
    y: (40 / height) * 2.2125
  };
  route.planeArt.setAttribute("transform", `scale(${planeScale.x} ${planeScale.y})`);
  const shimmerLength = Math.min(route.pathLength * 0.24, 32000 / width);
  route.shimmer.style.strokeDasharray = `${shimmerLength} ${route.pathLength - shimmerLength}`;
  route.shimmer.style.strokeDashoffset = "0";
}

let planeScaleFrame = 0;
window.addEventListener("resize", () => {
  if (planeScaleFrame) window.cancelAnimationFrame(planeScaleFrame);
  planeScaleFrame = window.requestAnimationFrame(updatePlaneScale);
}, { passive: true });

function applyLanguage(language, animate) {
  const languageChanged = language !== currentLanguage;
  currentLanguage = language;
  savePreference(LANGUAGE_KEY, language);
  if (languageChanged) changeMusicTrack(language);
  document.documentElement.lang = language;
  languageButtons.forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const setText = (element, text) => {
    if (element.dataset.i18n !== "groom" && element.dataset.i18n !== "bride") {
      element.textContent = text;
      return;
    }

    const letters = graphemeSegmenter
      ? [...graphemeSegmenter.segment(text)].map(({ segment }) => segment)
      : Array.from(text);
    element.replaceChildren(...letters.map((letter) => {
      const span = document.createElement("span");
      span.className = "name-letter";
      span.setAttribute("aria-hidden", "true");
      span.textContent = letter === " " ? "\u00a0" : letter;
      return span;
    }));
  };

  const updateText = () => {
    translatedElements.forEach((element) => {
      const key = element.dataset.i18n;
      if (key) setText(element, translations[language][key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const key = element.dataset.i18nAria;
      if (key) element.setAttribute("aria-label", translations[language][key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
      const key = element.dataset.i18nTitle;
      if (key) element.setAttribute("title", translations[language][key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      const key = element.dataset.i18nAlt;
      if (key) element.setAttribute("alt", translations[language][key]);
    });

    mobileMenuToggle.setAttribute(
      "aria-label",
      translations[language][mobileMenuOpen ? "menuClose" : "menuOpen"]
    );

    musicButton.setAttribute(
      "aria-label",
      translations[language][musicEnabled ? "musicOn" : "musicOff"]
    );
    savePreference(LANGUAGE_KEY, language);
  };

  if (!animate || prefersReducedMotion) {
    updateText();
    return;
  }

  if (languageTransition) window.clearTimeout(languageTransition);
  translatedElements.forEach((element) => element.classList.add("is-changing"));
  languageTransition = window.setTimeout(() => {
    updateText();
    requestAnimationFrame(() => {
      translatedElements.forEach((element) => element.classList.remove("is-changing"));
    });
  }, 150);
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    if (language !== currentLanguage) applyLanguage(language, true);
  });
});

function setMusicEnabled(enabled) {
  musicEnabled = enabled;
  musicButton.setAttribute("aria-pressed", String(enabled));
  musicButton.setAttribute(
    "aria-label",
    translations[currentLanguage][enabled ? "musicOn" : "musicOff"]
  );
  savePreference(MUSIC_KEY, enabled ? "on" : "off");

  if (enabled) {
    if (audio.paused) startBackgroundMusic();
    else fadeMusicTo(musicVolume / 100, 120);
  } else {
    if (!musicTransitioning) {
      fadeMusicTo(0, 320, () => {
        if (!musicEnabled) audio.pause();
      });
    }
  }
}

function updateVolumeControl() {
  volumeSlider.value = String(musicVolume);
  volumeValue.value = `${musicVolume}%`;
  volumeValue.textContent = `${musicVolume}%`;
}

function setMusicVolume(value) {
  musicVolume = Math.max(0, Math.min(100, Number(value)));
  savePreference(MUSIC_VOLUME_KEY, String(musicVolume));
  updateVolumeControl();

  if (!musicTransitioning && !audio.paused && musicEnabled) {
    fadeMusicTo(musicVolume / 100, 120);
  }
}

function fadeMusicTo(targetVolume, duration, onComplete) {
  if (musicFadeFrame) window.cancelAnimationFrame(musicFadeFrame);

  const initialVolume = audio.volume;
  const startTime = performance.now();
  const updateVolume = (time) => {
    const progress = Math.min((time - startTime) / duration, 1);
    audio.volume = initialVolume + (targetVolume - initialVolume) * progress;

    if (progress < 1) {
      musicFadeFrame = window.requestAnimationFrame(updateVolume);
      return;
    }

    musicFadeFrame = 0;
    if (onComplete) onComplete();
  };

  musicFadeFrame = window.requestAnimationFrame(updateVolume);
}

function startBackgroundMusic() {
  if (!musicEnabled || musicTransitioning || !audio.paused) return;

  const targetVolume = musicVolume / 100;
  audio.volume = targetVolume;
  const playback = audio.play();
  if (playback && typeof playback.then === "function") {
    playback.then(() => {
      if (!musicEnabled || musicTransitioning) {
        audio.pause();
        return;
      }
      musicAutoplayPending = false;
      audio.volume = 0;
      fadeMusicTo(targetVolume, 500);
    }).catch((error) => {
      if (error.name === "NotAllowedError") {
        musicAutoplayPending = true;
        audio.volume = 0;
        return;
      }
      console.error("The background music could not be played.", error);
    });
    return;
  }

  musicAutoplayPending = false;
  fadeMusicTo(targetVolume, 500);
}

function changeMusicTrack(language) {
  if (language === musicLanguage && !musicTransitioning) return;

  musicTransitioning = true;
  fadeMusicTo(0, 500, () => {
    audio.pause();
    audio.currentTime = 0;
    musicLanguage = language;
    audio.src = `assets/music/${language === "hi" ? "hindi" : "ab"}.mp3`;
    audio.load();
    audio.currentTime = 0;
    musicTransitioning = false;
    if (musicEnabled) startBackgroundMusic();
  });
}

audio.addEventListener("error", () => {
  console.error("The background music could not be loaded.", audio.error);
});

musicButton.addEventListener("click", () => setMusicEnabled(!musicEnabled));
volumeSlider.addEventListener("input", () => setMusicVolume(volumeSlider.value));
window.addEventListener("pointerdown", (event) => {
  if (musicAutoplayPending && !event.target.closest(".music-button")) startBackgroundMusic();
}, true);
window.addEventListener("keydown", (event) => {
  if (musicAutoplayPending && !event.target.closest(".music-button")) startBackgroundMusic();
}, true);

function createParticles() {
  const field = document.querySelector(".particle-field");
  const count = window.matchMedia("(max-width: 600px)").matches ? 12 : 18;
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${8 + Math.random() * 84}%`;
    particle.style.top = `${10 + Math.random() * 80}%`;
    particle.style.opacity = `${0.035 + Math.random() * 0.12}`;
    particle.style.transform = `scale(${0.65 + Math.random() * 0.8})`;
    field.appendChild(particle);
  }
}

function showStaticHero() {
  heroBackground.style.opacity = "1";
  document.querySelectorAll(".ornament-line").forEach((line) => {
    line.style.width = "100%";
  });
  document.querySelectorAll(".ornament-dot").forEach((dot) => {
    dot.style.opacity = "1";
    dot.style.transform = "scale(1)";
  });
  document.querySelectorAll(".ornament-line").forEach((line) => {
    line.style.transform = "scaleX(1)";
  });
  document.querySelector(".name-glow").style.opacity = "1";
  route.track.style.opacity = "1";
  route.origin.style.opacity = "1";
  route.base.style.strokeDashoffset = "0";
  route.progress.style.strokeDashoffset = "0";
  route.plane.style.opacity = "1";
  route.plane.setAttribute("transform", "translate(964 20)");
  route.planeArt.setAttribute("transform", `scale(${planeScale.x} ${planeScale.y})`);
  route.glow.style.opacity = "0.7";
  route.shimmer.style.opacity = "0";
  route.destination.classList.add("is-arrived");
  if (musicEnabled) musicButton.setAttribute("aria-pressed", "true");
  startCinematicIntro();
}

const HERO_TIMING_SCALE = 5 / 2.8;

function heroDuration(seconds) {
  return seconds * HERO_TIMING_SCALE;
}

function animateRoute(timeline, gsap) {
  const pathProgress = { value: 0, tilt: 0, scale: 1, bounceY: 0 };
  const moveOnSvgPath = () => {
    const distance = pathProgress.value * route.pathLength;
    const point = route.base.getPointAtLength(distance);
    const nextPoint = route.base.getPointAtLength(Math.min(distance + 0.5, route.pathLength));
    const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);
    route.plane.setAttribute(
      "transform",
      `translate(${point.x} ${point.y + pathProgress.bounceY}) rotate(${angle})`
    );
    route.planeArt.setAttribute(
      "transform",
      `scale(${planeScale.x * pathProgress.scale} ${planeScale.y * pathProgress.scale}) rotate(${pathProgress.tilt})`
    );
  };

  timeline
    .to(route.origin, { opacity: 1, duration: heroDuration(0.08), ease: "power4.out" })
    .to(route.track, { opacity: 1, duration: heroDuration(0.08) }, "<")
    .to(route.base, {
      strokeDashoffset: 0,
      duration: heroDuration(0.1),
      ease: "power2.inOut"
    }, `-=${heroDuration(0.02)}`)
    .addLabel("routeReady", ">")
    .to(route.destination, { opacity: 1, duration: heroDuration(0.1), ease: "power4.out" }, "routeReady")
    .set(route.plane, { opacity: 1 }, "routeReady")
    .to(route.glow, { opacity: 0.82, duration: heroDuration(0.08) }, "routeReady")
    .to(pathProgress, {
      value: 1,
      tilt: -4,
      onUpdate: moveOnSvgPath,
      duration: heroDuration(0.32),
      ease: flightEase
    }, `routeReady+=${heroDuration(0.06)}`)
    .to(route.progress, {
      strokeDashoffset: 0,
      duration: heroDuration(0.32),
      ease: flightEase
    }, `routeReady+=${heroDuration(0.06)}`)
    .to(route.glow, {
      opacity: 0.42,
      duration: heroDuration(0.1),
      ease: "sine.inOut",
      repeat: 2,
      yoyo: true
    }, "<")
    .addLabel("landed", `routeReady+=${heroDuration(0.38)}`)
    .add(() => route.destination.classList.add("is-arrived"), "landed")
    .to(pathProgress, {
      tilt: 0,
      scale: 1.06,
      bounceY: -4,
      onUpdate: moveOnSvgPath,
      duration: heroDuration(0.05),
      ease: "power1.out"
    }, "landed")
    .to(pathProgress, {
      scale: 1,
      bounceY: 0,
      onUpdate: moveOnSvgPath,
      duration: heroDuration(0.07),
      ease: "bounce.out"
    }, `landed+=${heroDuration(0.05)}`)
    .addLabel("settled", `landed+=${heroDuration(0.12)}`)
    .to(route.pulse, { opacity: 0.78, scale: 2.5, duration: heroDuration(0.1), ease: "power1.out" }, "landed")
    .to(route.pulse, { opacity: 0, scale: 4.1, duration: heroDuration(0.1), ease: "power1.out" }, `landed+=${heroDuration(0.03)}`)
    .fromTo(route.shimmer, {
      opacity: 0,
      strokeDashoffset: 0
    }, {
      opacity: 0.95,
      strokeDashoffset: -route.pathLength,
      duration: heroDuration(0.12),
      ease: "power1.inOut"
    }, "settled")
    .to(route.shimmer, { opacity: 0, duration: heroDuration(0.03), ease: "power1.in" }, `settled+=${heroDuration(0.12)}`)
    .to(route.progress, {
      strokeWidth: 2,
      filter: "drop-shadow(0 0 5px rgba(200, 164, 90, 0.9))",
      duration: heroDuration(0.05)
    }, "landed")
    .to(route.progress, {
      strokeWidth: 1.15,
      filter: "drop-shadow(0 0 2px rgba(200, 164, 90, 0.4))",
      duration: heroDuration(0.1)
    }, `landed+=${heroDuration(0.05)}`)
    .to({}, { duration: heroDuration(0.15) }, "settled");
  timeline.eventCallback("onComplete", startCinematicIntro);
}

let flightEase = "power2.inOut";

let cinematicIntroStarted = false;
let cinematicIntroFinished = false;
let introPlaybackDelay = null;
let introEndTimeline = null;

function showGlobalNavigation() {
  if (globalNavigationShown) return;
  globalNavigationShown = true;
  navigationControls.append(languageSwitch, musicControls);
  siteNavigation.inert = false;
  siteNavigation.setAttribute("aria-hidden", "false");
  siteNavigation.classList.add("is-visible");
  lastNavigationScrollY = window.scrollY;

  if (window.gsap && !prefersReducedMotion) {
    window.gsap.fromTo(
      siteNavigation,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.6, ease: "power2.out" }
    );
  } else {
    siteNavigation.style.opacity = "1";
    siteNavigation.style.visibility = "visible";
  }
}

function showInvitationEndcard() {
  if (prefersReducedMotion || !window.gsap) {
    cinematicIntro.style.opacity = "1";
    cinematicIntro.style.visibility = "visible";
    introMedia.style.opacity = "0";
    invitationEndcard.style.opacity = "1";
    invitationEndcard.style.visibility = "visible";
    introSkipButton.style.display = "none";
    invitationEndcard.setAttribute("aria-hidden", "false");
    showGlobalNavigation();
    return;
  }

  window.gsap.to(introMedia, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut" });
  window.gsap.to(invitationEndcard, {
    autoAlpha: 1,
    duration: 0.9,
    ease: "power2.out",
    delay: 0.2,
    onComplete: showGlobalNavigation
  });
  window.gsap.to(introSkipButton, { autoAlpha: 0, duration: 0.25 });
  invitationEndcard.setAttribute("aria-hidden", "false");
}

function finishCinematicIntro() {
  if (cinematicIntroFinished) return;
  cinematicIntroFinished = true;
  introVideo.pause();
  introSkipButton.disabled = true;
  introSkipButton.setAttribute("aria-hidden", "true");
  if (introPlaybackDelay) introPlaybackDelay.kill();

  const firstName = document.querySelector(".name--first").textContent.trim();
  const conjunction = document.querySelector(".ampersand").textContent.trim();
  const secondName = document.querySelector(".name--second").textContent.trim();
  const revealParts = [
    ["intro-reveal-part intro-reveal-name", firstName],
    ["intro-reveal-part intro-reveal-ampersand", conjunction],
    ["intro-reveal-part intro-reveal-name", secondName]
  ].map(([className, text]) => {
    const part = document.createElement("span");
    part.className = className;
    part.textContent = text;
    return part;
  });
  introNameReveal.replaceChildren(...revealParts);

  if (prefersReducedMotion || !window.gsap) {
    showInvitationEndcard();
    return;
  }

  introEndTimeline = window.gsap.timeline();
  introEndTimeline
    .to(introNameReveal, {
      autoAlpha: 1,
      filter: "blur(0px)",
      duration: 0.85,
      ease: "power3.out"
    })
    .to({}, { duration: 2 })
    .to(introNameReveal, {
      autoAlpha: 0,
      filter: "blur(5px)",
      duration: 0.45,
      ease: "power2.in"
    })
    .add(showInvitationEndcard);
}

function startIntroPlayback() {
  if (cinematicIntroFinished) return;
  introVideo.pause();
  try {
    introVideo.currentTime = 0;
  } catch (error) {
    console.warn("The intro video could not rewind to its first frame.", error);
  }
  window.gsap.set(introMedia, { autoAlpha: 0 });
  const transition = window.gsap.timeline({
    onComplete: () => {
      if (prefersReducedMotion) {
        finishCinematicIntro();
        return;
      }

      introPlaybackDelay = window.gsap.delayedCall(0.65, () => {
        introPlaybackDelay = null;
        if (cinematicIntroFinished) return;
        const playback = introVideo.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch((error) => {
            console.warn("The browser could not play the intro video.", error);
            finishCinematicIntro();
          });
        }
      });
    }
  });
  transition
    .to(cinematicIntro, {
      autoAlpha: 1,
      duration: 0.32,
      ease: "power4.out",
      onStart: () => cinematicIntro.setAttribute("aria-hidden", "false")
    })
    .to(introMedia, {
      autoAlpha: 1,
      duration: 0.42,
      ease: "power3.out"
    }, "<0.04");
}

function startCinematicIntro() {
  if (cinematicIntroStarted) return;
  cinematicIntroStarted = true;

  if (prefersReducedMotion || !window.gsap) {
    cinematicIntro.style.visibility = "visible";
    cinematicIntro.style.opacity = "1";
    cinematicIntro.setAttribute("aria-hidden", "false");
    showInvitationEndcard();
    return;
  }

  const ready = () => {
    if (cinematicIntroFinished) return;
    startIntroPlayback();
  };
  const failed = () => {
    console.warn("The intro video could not be loaded.");
    cinematicIntro.style.visibility = "visible";
    cinematicIntro.style.opacity = "1";
    cinematicIntro.setAttribute("aria-hidden", "false");
    finishCinematicIntro();
  };

  if (introVideo.error) {
    failed();
    return;
  }

  if (introVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    ready();
  } else {
    introVideo.addEventListener("loadeddata", ready, { once: true });
    introVideo.addEventListener("error", failed, { once: true });
  }
}

function skipCinematicIntro() {
  if (cinematicIntroFinished) return;
  cinematicIntroFinished = true;
  introVideo.pause();
  if (introPlaybackDelay) {
    introPlaybackDelay.kill();
    introPlaybackDelay = null;
  }
  if (introEndTimeline) introEndTimeline.kill();
  introSkipButton.disabled = true;
  introSkipButton.setAttribute("aria-hidden", "true");
  showInvitationEndcard();
}

introVideo.addEventListener("ended", finishCinematicIntro);
introVideo.addEventListener("loadedmetadata", () => {
  if (introVideo.videoWidth > introVideo.videoHeight) {
    introPhoneFrame.classList.add("is-landscape");
  }
});
introSkipButton.addEventListener("click", skipCinematicIntro);
function hideCinematicIntro() {
  if (introDismissalStarted || cinematicIntro.getAttribute("aria-hidden") === "true") return;
  introDismissalStarted = true;

  const finishDismissal = () => {
    cinematicIntro.setAttribute("aria-hidden", "true");
    invitationEndcard.setAttribute("aria-hidden", "true");
  };

  if (window.gsap && !prefersReducedMotion) {
    window.gsap.to(cinematicIntro, {
      autoAlpha: 0,
      duration: 0.75,
      ease: "power2.inOut",
      onComplete: finishDismissal
    });
  } else {
    cinematicIntro.style.visibility = "hidden";
    cinematicIntro.style.opacity = "0";
    finishDismissal();
  }
}

function openWeddingContent(target, focusTarget) {
  document.body.classList.add("invitation-open");
  weddingContent.setAttribute("aria-hidden", "false");
  weddingContent.classList.add("is-open");
  navigationScrollLockUntil = Date.now() + 900;

  if (cinematicIntro.getAttribute("aria-hidden") !== "true") hideCinematicIntro();

  window.requestAnimationFrame(() => {
    if (focusTarget && target === quoteHeading) target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });
}

function navigateToSection(link) {
  const target = document.querySelector(link.hash);
  if (!target) return;

  window.history.replaceState(null, "", link.hash);
  const focusTarget = link.hash === "#quote";
  if (mobileMenuOpen) {
    setMobileMenuOpen(false, () => openWeddingContent(target, focusTarget));
  } else {
    openWeddingContent(target, focusTarget);
  }
}

function setMobileMenuOpen(open, onClose) {
  if (mobileMenuOpen === open) {
    if (!open && onClose) onClose();
    return;
  }

  mobileMenuOpen = open;
  mobileMenuToggle.setAttribute("aria-expanded", String(open));
  mobileMenuToggle.setAttribute(
    "aria-label",
    translations[currentLanguage][open ? "menuClose" : "menuOpen"]
  );
  siteNavigation.classList.toggle("is-menu-open", open);

  if (open) {
    document.body.classList.add("mobile-menu-open");
    mobileNavigationPanel.inert = false;
    mobileNavigationPanel.setAttribute("aria-hidden", "false");
    mobileNavigationPanel.classList.add("is-open");

    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(
        mobileNavigationPanel,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.42, ease: "power3.out" }
      );
    } else {
      mobileNavigationPanel.style.opacity = "1";
      mobileNavigationPanel.style.visibility = "visible";
    }

    const firstLink = mobileNavigationPanel.querySelector("a");
    if (firstLink) {
      window.requestAnimationFrame(() => {
        if (mobileMenuOpen) firstLink.focus({ preventScroll: true });
      });
    }
    return;
  }

  const finishClosing = () => {
    mobileNavigationPanel.classList.remove("is-open");
    mobileNavigationPanel.inert = true;
    mobileNavigationPanel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("mobile-menu-open");
    mobileMenuToggle.focus({ preventScroll: true });
    if (onClose) onClose();
  };

  if (window.gsap && !prefersReducedMotion) {
    window.gsap.to(mobileNavigationPanel, {
      autoAlpha: 0,
      y: 12,
      duration: 0.28,
      ease: "power2.in",
      onComplete: finishClosing
    });
  } else {
    mobileNavigationPanel.style.opacity = "0";
    mobileNavigationPanel.style.visibility = "hidden";
    finishClosing();
  }
}

mobileMenuToggle.addEventListener("click", () => setMobileMenuOpen(!mobileMenuOpen));
document.querySelectorAll(".site-navigation a[href^='#'], .mobile-navigation-panel a[href^='#']")
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateToSection(link);
    });
  });

document.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && mobileMenuOpen) {
    const links = [...mobileNavigationPanel.querySelectorAll("a[href]")];
    if (!links.length) {
      event.preventDefault();
      mobileMenuToggle.focus({ preventScroll: true });
      return;
    }

    const firstLink = links[0];
    const lastLink = links[links.length - 1];
    if (event.shiftKey && (
      document.activeElement === firstLink
      || !mobileNavigationPanel.contains(document.activeElement)
    )) {
      event.preventDefault();
      lastLink.focus({ preventScroll: true });
    } else if (!event.shiftKey && (
      document.activeElement === lastLink
      || !mobileNavigationPanel.contains(document.activeElement)
    )) {
      event.preventDefault();
      firstLink.focus({ preventScroll: true });
    }
    return;
  }

  if (event.key === "Escape" && mobileMenuOpen) {
    setMobileMenuOpen(false);
    mobileMenuToggle.focus();
  }
});

function updateNavigationOnScroll() {
  navigationScrollFrame = 0;
  if (!globalNavigationShown) return;

  const currentY = window.scrollY;
  if (mobileMenuOpen || Date.now() < navigationScrollLockUntil) {
    lastNavigationScrollY = currentY;
    return;
  }

  const movement = currentY - lastNavigationScrollY;
  if (currentY <= 56 || movement < -7) {
    siteNavigation.classList.remove("is-scroll-hidden");
  } else if (currentY > 56 && movement > 7) {
    siteNavigation.classList.add("is-scroll-hidden");
  }
  lastNavigationScrollY = currentY;
}

window.addEventListener("scroll", () => {
  if (navigationScrollFrame) return;
  navigationScrollFrame = window.requestAnimationFrame(updateNavigationOnScroll);
}, { passive: true });

invitationOpenButton.addEventListener("click", () => openWeddingContent(quoteHeading, true));

function startWeddingCountdown() {
  const targetTime = new Date("2027-03-01T19:00:00+05:30").getTime();
  const values = {
    days: document.querySelector('[data-countdown="days"]'),
    hours: document.querySelector('[data-countdown="hours"]'),
    minutes: document.querySelector('[data-countdown="minutes"]'),
    seconds: document.querySelector('[data-countdown="seconds"]')
  };

  const render = () => {
    let remaining = Math.max(0, targetTime - Date.now());
    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    values.days.textContent = String(days).padStart(2, "0");
    values.hours.textContent = String(hours).padStart(2, "0");
    values.minutes.textContent = String(minutes).padStart(2, "0");
    values.seconds.textContent = String(seconds).padStart(2, "0");
  };

  render();
  window.setInterval(render, 1000);
}

function createWeddingParticles() {
  const field = document.querySelector(".wedding-particles");
  const count = window.matchMedia("(max-width: 600px)").matches ? 9 : 16;

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    particle.className = "wedding-particle";
    particle.style.left = `${5 + Math.random() * 90}%`;
    particle.style.top = `${8 + Math.random() * 84}%`;
    particle.style.setProperty("--particle-duration", `${18 + Math.random() * 20}s`);
    particle.style.setProperty("--particle-delay", `${-Math.random() * 24}s`);
    particle.style.setProperty("--particle-drift", `${-9 + Math.random() * 18}px`);
    particle.style.opacity = `${0.035 + Math.random() * 0.055}`;
    field.appendChild(particle);
  }
}

function initializeWeddingReveals() {
  const revealItems = [...weddingContent.querySelectorAll("[data-reveal]")];
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      currentObserver.unobserve(item);

      if (prefersReducedMotion || !window.gsap) {
        item.classList.add("is-revealed");
        return;
      }

      window.gsap.to(item, {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.82,
        ease: "power3.out",
        onComplete: () => item.classList.add("is-revealed")
      });
    });
  }, {
    threshold: 0.16,
    rootMargin: "0px 0px -7% 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
}

function initializeGalleryLightbox() {
  const dialog = document.querySelector("#gallery-lightbox");
  const viewerImage = dialog && dialog.querySelector(".gallery-lightbox__image");
  const viewerFrame = dialog && dialog.querySelector(".gallery-lightbox__frame");
  const viewerStatus = dialog && dialog.querySelector(".gallery-lightbox__status");
  const closeButton = dialog && dialog.querySelector(".gallery-lightbox__close");
  const previousButton = dialog && dialog.querySelector(".gallery-lightbox__navigation--previous");
  const nextButton = dialog && dialog.querySelector(".gallery-lightbox__navigation--next");
  const galleryImages = [...document.querySelectorAll(".gallery-card img[role='button']")];

  if (!dialog || !viewerImage || typeof dialog.showModal !== "function" || !galleryImages.length) return;

  const lockedBodyProperties = ["position", "top", "left", "right", "width", "overflow"];
  let currentIndex = -1;
  let opener = null;
  let pageScrollY = 0;
  let bodyStyleSnapshot = null;
  let touchStart = null;

  const preloadImage = (index) => {
    const image = new Image();
    image.decoding = "async";
    image.src = galleryImages[index].src;
  };

  const showImage = (index) => {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const selectedImage = galleryImages[currentIndex];
    viewerImage.src = selectedImage.currentSrc || selectedImage.src;
    viewerImage.alt = selectedImage.alt;
    viewerStatus.textContent = `${currentIndex + 1} of ${galleryImages.length}: ${selectedImage.alt}`;
    preloadImage((currentIndex + 1) % galleryImages.length);
    preloadImage((currentIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const changeImage = (direction) => {
    showImage(currentIndex + direction);
  };

  const restorePage = () => {
    if (!bodyStyleSnapshot) return;
    bodyStyleSnapshot.forEach(([property, value, priority]) => {
      if (value) {
        document.body.style.setProperty(property, value, priority);
      } else {
        document.body.style.removeProperty(property);
      }
    });
    bodyStyleSnapshot = null;
    document.body.classList.remove("gallery-lightbox-open");
    window.scrollTo(0, pageScrollY);

    if (opener && opener.isConnected) {
      try {
        opener.focus({ preventScroll: true });
      } catch (error) {
        opener.focus();
      }
    }

    opener = null;
    currentIndex = -1;
  };

  const openViewer = (index, trigger) => {
    if (dialog.open) return;
    opener = trigger;
    pageScrollY = window.scrollY;
    bodyStyleSnapshot = lockedBodyProperties.map((property) => [
      property,
      document.body.style.getPropertyValue(property),
      document.body.style.getPropertyPriority(property)
    ]);

    document.body.classList.add("gallery-lightbox-open");
    document.body.style.position = "fixed";
    document.body.style.top = `-${pageScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    showImage(index);
    dialog.showModal();
    closeButton.focus();
    window.requestAnimationFrame(() => {
      if (dialog.open) dialog.classList.add("is-visible");
    });
  };

  galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => openViewer(index, image));
    image.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openViewer(index, image);
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  previousButton.addEventListener("click", () => changeImage(-1));
  nextButton.addEventListener("click", () => changeImage(1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target === viewerFrame) dialog.close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeImage(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      changeImage(1);
    }
  });

  dialog.addEventListener("close", () => {
    dialog.classList.remove("is-visible");
    restorePage();
  });

  viewerImage.addEventListener("touchstart", (event) => {
    if (event.touches.length === 1) {
      touchStart = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY
      };
    }
  }, { passive: true });

  viewerImage.addEventListener("touchend", (event) => {
    if (!touchStart || event.changedTouches.length !== 1) return;
    const deltaX = event.changedTouches[0].clientX - touchStart.x;
    const deltaY = event.changedTouches[0].clientY - touchStart.y;
    touchStart = null;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;
    changeImage(deltaX < 0 ? 1 : -1);
  }, { passive: true });

  viewerImage.addEventListener("touchcancel", () => {
    touchStart = null;
  }, { passive: true });
}

let galleryParallaxFrame = 0;

function updateGalleryParallax() {
  if (
    !document.body.classList.contains("invitation-open")
    || prefersReducedMotion
    || !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    return;
  }

  if (galleryParallaxFrame) return;
  galleryParallaxFrame = window.requestAnimationFrame(() => {
    galleryParallaxFrame = 0;
    const viewportHeight = window.innerHeight || 1;
    document.querySelectorAll(".gallery-card img[data-parallax]").forEach((image) => {
      const bounds = image.getBoundingClientRect();
      const distanceFromCenter = (bounds.top + bounds.height / 2 - viewportHeight / 2) / viewportHeight;
      const offset = Math.max(-12, Math.min(12, distanceFromCenter * -16));
      image.style.setProperty("--parallax-offset", `${offset.toFixed(2)}px`);
    });
  });
}

createWeddingParticles();
startWeddingCountdown();
initializeWeddingReveals();
initializeGalleryLightbox();
window.addEventListener("scroll", updateGalleryParallax, { passive: true });
window.addEventListener("resize", updateGalleryParallax, { passive: true });

if (prefersReducedMotion) {
  document.body.classList.add("invitation-open");
  weddingContent.setAttribute("aria-hidden", "false");
  weddingContent.classList.add("is-open");
}

function runIntro() {
  const gsap = window.gsap;
  if (!gsap || prefersReducedMotion) {
    showStaticHero();
    return;
  }

  if (gsap.registerPlugin && window.CustomEase) gsap.registerPlugin(window.CustomEase);
  if (window.CustomEase) {
    flightEase = window.CustomEase.create(
      "luxuryFlight",
      "M0,0 C0.12,0 0.16,0.12 0.28,0.42 0.48,0.91 0.74,1 0.88,1 0.95,1 0.97,1 1,1"
    );
  }

  gsap.to(heroBackground, { opacity: 1, duration: heroDuration(0.3), ease: "power4.out" });
  gsap.fromTo(
    ".ambient-glow--center",
    { opacity: 0.35, scale: 0.86 },
    {
      opacity: 0.9,
      scale: 1,
      duration: heroDuration(0.65),
      ease: "power4.out",
      delay: heroDuration(0.15)
    }
  );
  gsap.fromTo(
    ".eyebrow",
    { opacity: 0, y: 14 },
    {
      opacity: 1,
      y: 0,
      duration: heroDuration(0.5),
      ease: "power4.out",
      delay: heroDuration(0.3)
    }
  );
  gsap.to(".ornament-line", {
    scaleX: 1,
    duration: heroDuration(0.3),
    stagger: heroDuration(0.14),
    ease: "power4.out",
    delay: heroDuration(0.8)
  });
  gsap.to(".ornament-dot", {
    opacity: 1,
    scale: 1,
    duration: heroDuration(0.2),
    stagger: heroDuration(0.04),
    ease: "back.out(1.8)",
    delay: heroDuration(1)
  });
  gsap.to(".name-glow", {
    opacity: 1,
    duration: heroDuration(0.7),
    delay: heroDuration(0.8)
  });
  gsap.fromTo(
    ".name--first .name-letter",
    { opacity: 0, y: 20, filter: "blur(4px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: heroDuration(0.45),
      stagger: heroDuration(0.025),
      ease: "power4.out",
      delay: heroDuration(0.8)
    }
  );
  gsap.fromTo(
    ".ampersand",
    { opacity: 0, scale: 0.84, filter: "blur(4px)" },
    {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      duration: heroDuration(0.35),
      ease: "power4.out",
      delay: heroDuration(1.05)
    }
  );
  gsap.fromTo(
    ".name--second .name-letter",
    { opacity: 0, y: 20, filter: "blur(4px)" },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: heroDuration(0.38),
      stagger: heroDuration(0.02),
      ease: "power4.out",
      delay: heroDuration(1)
    }
  );
  gsap.fromTo(
    ".date",
    { opacity: 0, y: 13 },
    {
      opacity: 1,
      y: 0,
      duration: heroDuration(0.35),
      ease: "power4.out",
      delay: heroDuration(1.6)
    }
  );

  const timeline = gsap.timeline({ delay: heroDuration(2) });
  animateRoute(timeline, gsap);
  timeline.to(hero, {
    autoAlpha: 0,
    duration: heroDuration(0.2),
    ease: "power2.inOut",
    onStart: startCinematicIntro,
    onComplete: () => hero.setAttribute("aria-hidden", "true")
  }, `>-${heroDuration(0.2)}`);

  gsap.fromTo(heroBackground, { scale: 1 }, {
    scale: 1.015,
    duration: heroDuration(2.8),
    ease: "power4.out"
  });
  gsap.fromTo(".hero-content", { scale: 1 }, {
    scale: 1.015,
    duration: heroDuration(2.8),
    ease: "power4.out"
  });
  gsap.to(".ambient-glow--center", {
    opacity: 0.7,
    scale: 1.06,
    duration: 15,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 2.5
  });
  gsap.to(".ambient-glow--horizon", {
    opacity: 0.75,
    scale: 1.08,
    duration: 21,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });
  gsap.to(".vignette", {
    opacity: 0.68,
    duration: 18,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });
  gsap.to(".hero-content", {
    y: "-=4",
    duration: heroDuration(2.8),
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 1.8
  });

  gsap.utils.toArray(".particle").forEach((particle, index) => {
    gsap.to(particle, {
      y: index % 2 === 0 ? -12 : 10,
      x: index % 3 === 0 ? 6 : -5,
      opacity: 0.035 + Math.random() * 0.12,
      duration: 9 + Math.random() * 7,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: Math.random() * 2
    });
  });
}

function enableParallax() {
  if (prefersReducedMotion || !window.gsap || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }

  let frame = 0;
  hero.addEventListener("pointermove", (event) => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      window.gsap.to(".ambient-glow--center", {
        x: x * 22,
        y: y * 17,
        duration: 1.1,
        ease: "power2.out",
        overwrite: "auto"
      });
      window.gsap.to(".ambient-glow--horizon", {
        x: x * -14,
        y: y * -9,
        duration: 1.3,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
  }, { passive: true });
}

createParticles();
updatePlaneScale();
applyLanguage(currentLanguage, false);
updateVolumeControl();
musicButton.setAttribute("aria-pressed", String(musicEnabled));
musicButton.setAttribute(
  "aria-label",
  translations[currentLanguage][musicEnabled ? "musicOn" : "musicOff"]
);
if (musicEnabled) startBackgroundMusic();
runIntro();
enableParallax();
