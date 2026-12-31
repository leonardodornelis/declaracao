const PHRASES = [
  "Eu te amo",
  "I love you",
  "Te amo",
  "Je t'aime",
  "Ich liebe dich",
  "Ti amo",
  "Te iubesc",
  "T'estimo",
  "Quérote",
  "T'aimi",
  "Jau t'ador",
  "At amo",
  "Ti tengu caru",
  "Ti amu",
  "O soi di baine",
  "Dji t'inme",
  "Te quiero",
  "Ik hou van jou",
  "Jag älskar dig",
  "Jeg elsker dig",
  "Jeg elsker deg",
  "Ég elska þig",
  "Eg elski teg",
  "Ek het jou lief",
  "Ech hun dech gär",
  "Ik hâld fan dy",
  "A luv ye",
  "איך האב דיך ליב",
  "Я тебя люблю",
  "Я тебе кохаю",
  "Kocham cię",
  "Miluji tě",
  "Ľúbim ťa",
  "Обичам те",
  "Volim te",
  "Волим те",
  "Ljubim te",
  "Те сакам",
  "Я цябе кахаю",
  "Volim te puno",
  "मैं तुमसे प्यार करता हूँ",
  "আমি তোমাকে ভালোবাসি",
  "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
  "હું તને પ્રેમ કરું છું",
  "मी तुझ्यावर प्रेम करतो",
  "ମୁଁ ତୁମକୁ ଭଲ ପାଏ",
  "মই তোমাক ভাল পাওঁ",
  "म तिमीलाई माया गर्छु",
  "මම ඔයාට ආදරෙයි",
  "میں تم سے پیار کرتا ہوں",
  "مان توسان پيار ڪريان ٿو",
  "بہٕ چھس ژٕ محبت کران",
  "हांव तुका मोग करता",
  "हम तोरा सँ प्रेम करैत छी",
  "我爱你",
  "我愛你",
  "ང་ཁྱོད་ལ་དགའ།",
  "ငါမင်းကိုချစ်တယ်",
  "愛してる",
  "사랑해",
  "أحبك",
  "אני אוהב אותך",
  "እወድሻለሁ",
  "የቕረብኩኺ እየ",
  "Ina son ki",
  "Waan ku jeclahay",
  "Inħobbok",
  "Ani jaaladha",
  "Nakupenda",
  "Ngiyakuthanda",
  "Ndiyakuthanda",
  "Mo nifẹ rẹ",
  "A hụrụ m gị n'anya",
  "Ndinokuda",
  "Ndagukunda",
  "Nalingi yo",
  "Dama na la",
  "Me dɔ wo",
  "Ke a go rata",
  "Ke a go rata thata",
  "Ndimakukonda",
  "Saya cinta padamu",
  "Aku cinta kamu",
  "Mahal kita",
  "Aku tresna karo kowe",
  "Abdi bogoh ka anjeun",
  "Tiako ianao",
  "Aloha wau iā ʻoe",
  "Ou te alofa ia te oe",
  "Gi higugma ko ikaw",
  "Au domoni iko",
  "Ua here vau ia oe",
  "Seni seviyorum",
  "Mən səni sevirəm",
  "Мен сені сүйемін",
  "Men seni sevaman",
  "Men seni süýýärin",
  "Мен сени сүйөм",
  "Мин сине яратам",
  "Мен سىزنى سۆيىمەن",
  "Rakastan sinua",
  "Szeretlek",
  "Ma armastan sind",
  "Mun ráhkistan du",
  "நான் உன்னை காதலிக்கிறேன்",
  "నేను నిన్ను ప్రేమిస్తున్నాను",
  "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
  "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
  "ฉันรักคุณ",
  "ຂ້ອຍຮັກເຈົ້າ",
  "Gouj gyaez mwngz",
  "Σ'αγαπώ",
  "Të dua",
  "Ես քեզ սիրում եմ",
  "მე შენ მიყვარხარ",
  "Maite zaitut",
  "Tá grá agam duit",
  "Rwy'n dy garu di",
  "Tha gaol agam ort",
  "Da garan ac'hanout",
  "دوستت دارم",
  "Ez hej te dikim",
  "زه تا سره مینه لرم",
  "Би чамд хайртай",
  "ខ្ញុំស្រលាញ់អ្នក",
  "Anh yêu em",
  "Mi amas vin",
  "Te amo, vita mea",
  "Kuyayki",
  "Rohayhu",
  "Nimitztlazohtla",
  "Mwen renmen ou",
  "Es mīlu tevi",
  "Aš tave myliu",
  "Ke a go rata, pelo yaka",
  "Сэ шІу усэлъэгъу",
  "Txin yaxtakuq",
  "አፈቅርሻለሁ።",
  "أنا أحبك",
  "كنبغيك",
  "بحبك",
  "T'aimo",
  "Սիրում եմ քեզ",
  "Կը սիրեմ քեզ",
  "Ti voi",
  "মই আপোনাক ভালপাওঁ",
  "Quiérote",
  "Kisakihitin",
  "Munsmawa",
  "M'bi fe",
  "мин һине яратам",
  "I liab di",
  "Nalikutemwa",
  "আমি আপনাকে ভালোবাসি।",
  "Namumùtan taka",
  "Karout a ran ac'hanout",
  "Go-nóhkwa’",
  "Nta amabo",
  "Gihigugma ko ikaw",
  "Oupus oku diya",
  "Ta ama yo",
  "Ai ranam dai",
  "Hu guiaya hao",
  "ᎬᎨᏳᎢ",
  "Nemehotȧtse",
  "𠊎愛你",
  "侬爱你",
  "Chi hollo li",
  "Ai tong ngonuk",
  "Эпĕ сана юрататăп",
  "Ich liibe-dich",
  "Guminavo zou diau",
  "My a'th kar",
  "Ecenokecis",
  "Diiawachisshik",
  "Inggegegman ta kaw",
  "Aheri",
  "Вә э ни",
  "Ңə э ни",
  "Mme ama fi",
  "Ig elsker dig",
  "Me lↄ wo",
  "Te quieru",
  "Minä rakastan sua",
  "Ti vuei ben",
  "Ámote",
  "Je la z'aime",
  "Que t'aimi",
  "Σε φιλῶ",
  "Asavakkit",
  "Rojhayhû",
  "Neet'ihthan",
  "Mwen renmen w",
  "Palangga ko ikaw",
  "Ka hmangai che",
  "Kuv hlub koj",
  "Aku sayau nuan",
  "Ayayaten ka",
  "Tshemenuadeden",
  "ᓇᒡᓕᒋᕙᒋᑦ",
  "Piqpagigikpiñ",
  "Gráím thú",
  "Mi luv yuh",
  "Ketta jaan bettu",
  "J't'aime",
  "Фӏыуэ узолъагъу",
  "Hemmeleɣ-kem",
  "Би чамд дуртав",
  "ನಾ ನಿನ್ನ ಪ್ರೀತಿಸ್ತೀನಿ",
  "Kaluguran daka",
  "Yatin wajo'",
  "Kuechum ce",
  "ǀNamsi ta ge a",
  "nĩngwendete",
  "I tangiriko",
  "Nəsƛ̕éʔ cxʷ",
  "Ang nono hamjakgo",
  "Мен сени сюемен",
  "Xoştim dewê",
  "Na kuhara",
  "טי אמו",
  "Thečhíȟila",
  "მა სი ქყოროფ",
  "Nalingi bino",
  "Suvaičen sinuu",
  "Na ku lata",
  "Nkwagala",
  "Mån æhtsáv duv",
  "Saya sayang kamu",
  "ഞാന്‍ നിന്നെ പ്രേമിക്കുന്നു",
  "Wajb’ila ti’ja",
  "Bi shimbe hairambi",
  "Ij io̧kwe eok",
  "Kesalul",
  "Ku toulló ñeloosí",
  "Mam nonga fo",
  "Nga ebonu",
  "Ayóó ánííníshní",
  "Nikugani",
  "Ninkukunda",
  "Gizaagi'in",
  "Iċ lufie þē",
  "ꦏꦸꦭꦠꦽꦱ꧀ꦤꦥꦚ꧀ꦗꦼꦤꦼꦁꦔꦤ꧀",
  "ผมรักคุณ",
  "Mi lavim yu",
  "ʻOku ou ʻofa ʻia koe",
  "Ndza ku rhandza",
  "Nkhukutemwa",
  "Medɔ wo",
  "Ndi a ni funa",
];

// Mensagem final. Para incluir um novo parágrafo ditado, acrescente o texto
// como um novo item no fim desta lista.
const FINALE_PARAGRAPHS = [
  "Esse ano se tornou mágico a partir do momento em que eu te conheci.",
  "No dia em que te conheci, eu estava nervoso e feliz. Achei lindo o jeito como você me olhou. Senti uma conexão especial, como nunca tinha sentido com ninguém.",
  "Com o passar dos dias, fui me apaixonando. Queria te conhecer mais e fazer parte da sua vida.",
  "Sou muito feliz com você e amo compartilhar a vida contigo. Tudo isso é muito especial para mim e quero viver isso pelo resto da minha vida.",
  "O seu jeito, o seu cheiro, o seu sorriso e o seu olhar me fascinam. Você é a pessoa mais importante do mundo para mim.",
  "Cheguei a um ponto em que não consigo imaginar viver uma vida onde você não exista. Sem você não há vida.",
  "Nunca imaginei que eu seria tão feliz com uma pessoa tão especial na minha vida. Quero viver uma vida com você.",
  "Quero que o próximo ano seja mágico para nós dois, e que a gente conquiste tudo junto: não só no próximo ano, mas pelo resto das nossas vidas, tudo o que sempre quisemos.",
  "Eu te amo, meu amor.",
];

const PHOTO_COUNT = 20;
const OPENING_COUNT = 3;
const SMILE_COUNT = 2;

const GALLERY_CAPTIONS = [
  "o começo de tudo",
  "os primeiros dias",
  "quando tudo começou",
  "o seu sorriso",
  "esse sorriso que eu amo",
  "um dia nosso",
  "perto de você",
  "o nosso jeito",
  "mais um instante",
  "você e eu",
  "esse olhar",
  "um abraço",
  "a noite de Halloween",
  "doces e sustos",
  "nós dois",
  "Florianópolis",
  "o mar e nós",
  "dias de viagem",
  "areia e sol",
  "para sempre",
];

function photoFileName(index) {
  return `photo-${String(index + 1).padStart(2, "0")}.jpg`;
}

function galleryGroup(index) {
  if (index < OPENING_COUNT) return "opening";
  if (index < OPENING_COUNT + SMILE_COUNT) return "smile";
  if (index < 12) return "outing";
  if (index < 14) return "halloween";
  return "trip";
}

const GALLERY = Array.from({ length: PHOTO_COUNT }, (_, index) => ({
  src: `images/${photoFileName(index)}`,
  fallback: index < 3 ? `images/placeholder-${index + 1}.svg` : "",
  caption: GALLERY_CAPTIONS[index],
  group: galleryGroup(index),
  file: photoFileName(index),
}));

const SPREAD_MS = 10000;
const SLIDE_MS = 4200;
const YOUTUBE_ID = "KS_TrJOQB-g";
const YOUTUBE_VOCAL_START = 80;
const YOUTUBE_EMBED = `https://www.youtube.com/embed/${YOUTUBE_ID}?start=${YOUTUBE_VOCAL_START}`;
let youtubePlayer = null;
let youtubeReady = false;
let youtubePlayPending = false;
let youtubePriming = false;
let youtubePrimed = false;

const phrasesEl = document.getElementById("phrases");
const loveBtn = document.getElementById("loveBtn");
const gallery = document.getElementById("gallery");
const slidesEl = document.getElementById("slides");
const captionEl = document.getElementById("galleryCaption");
const kickerEl = document.getElementById("galleryKicker");
const youtubeHost = document.getElementById("youtubeHost");
const loveHint = document.getElementById("loveHint");
const finaleEl = document.getElementById("finale");
const musicToggle = document.getElementById("musicToggle");
const volumeSlider = document.getElementById("volumeSlider");
const heartParticles = document.getElementById("heartParticles");

const phraseNodes = [];
const preloadedPhotos = [];
let started = false;
let musicPaused = false;
let musicVolume = 100;
let galleryIndex = 0;
let galleryTimer = null;
let layoutTargets = [];

function isMobile() {
  return window.innerWidth < 700;
}

function createPhrases() {
  phrasesEl.innerHTML = "";
  phraseNodes.length = 0;

  PHRASES.forEach((text) => {
    const el = document.createElement("span");
    el.className = "phrase";
    el.textContent = text;
    el.style.setProperty("--tilt", `${(Math.random() * 10 - 5).toFixed(2)}deg`);
    phrasesEl.appendChild(el);
    phraseNodes.push(el);
  });
}

function measurePhrases() {
  return phraseNodes.map((el) => ({
    w: Math.ceil(el.offsetWidth),
    h: Math.ceil(el.offsetHeight),
  }));
}

function centerKeepOut() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const mobile = isMobile();
  const width = Math.min(vw * (mobile ? 0.78 : 0.4), mobile ? 300 : 540);
  const height = mobile ? 130 : 170;
  return {
    left: (vw - width) / 2,
    right: (vw + width) / 2,
    top: (vh - height) / 2,
    bottom: (vh + height) / 2,
  };
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function phraseBox(xPct, yPct, size) {
  const cx = (window.innerWidth * xPct) / 100;
  const cy = (window.innerHeight * yPct) / 100;
  return {
    left: cx - size.w / 2,
    right: cx + size.w / 2,
    top: cy - size.h / 2,
    bottom: cy + size.h / 2,
  };
}

function boxesOverlap(a, b, gap) {
  return !(
    a.right + gap < b.left ||
    a.left - gap > b.right ||
    a.bottom + gap < b.top ||
    a.top - gap > b.bottom
  );
}

function hitsCenter(box, keepOut) {
  return !(
    box.right < keepOut.left ||
    box.left > keepOut.right ||
    box.bottom < keepOut.top ||
    box.top > keepOut.bottom
  );
}

function randomCandidate(size, index) {
  const mobile = isMobile();
  const marginX = Math.max(6, ((size.w / 2 + 8) / window.innerWidth) * 100);
  const marginY = Math.max(5, ((size.h / 2 + 8) / window.innerHeight) * 100);
  const mode = index % 5;

  if (mode === 0) {
    const edge = Math.floor(rand(0, 4));
    if (edge === 0) return { x: rand(marginX, 100 - marginX), y: rand(marginY, marginY + 12) };
    if (edge === 1) return { x: rand(marginX, 100 - marginX), y: rand(100 - marginY - 12, 100 - marginY) };
    if (edge === 2) return { x: rand(marginX, marginX + 14), y: rand(marginY, 100 - marginY) };
    return { x: rand(100 - marginX - 14, 100 - marginX), y: rand(marginY, 100 - marginY) };
  }

  if (mode === 1) {
    const angle = rand(0, Math.PI * 2);
    const radius = rand(mobile ? 28 : 24, mobile ? 40 : 38);
    return {
      x: 50 + Math.cos(angle) * radius,
      y: 50 + Math.sin(angle) * radius * 0.86,
    };
  }

  return {
    x: rand(marginX, 100 - marginX),
    y: rand(marginY, 100 - marginY),
  };
}

function layoutPhrases() {
  const mobile = isMobile();
  const gap = mobile ? 6 : 10;
  const keepOut = centerKeepOut();
  const sizes = measurePhrases();
  const targets = new Array(phraseNodes.length);
  const placed = [];

  phraseNodes.forEach((_, index) => {
    const size = sizes[index];
    let chosen = null;

    for (let attempt = 0; attempt < 180; attempt += 1) {
      const candidate = randomCandidate(size, index + attempt);
      const box = phraseBox(candidate.x, candidate.y, size);
      const inside =
        box.left >= 4 &&
        box.top >= 4 &&
        box.right <= window.innerWidth - 4 &&
        box.bottom <= window.innerHeight - 4;
      if (!inside || hitsCenter(box, keepOut)) continue;
      if (placed.some((other) => boxesOverlap(box, other, gap))) continue;
      chosen = { x: candidate.x, y: candidate.y, box };
      break;
    }

    if (!chosen) {
      const fallback = randomCandidate(size, index);
      chosen = {
        x: Math.min(92, Math.max(8, fallback.x)),
        y: Math.min(92, Math.max(8, fallback.y)),
        box: phraseBox(fallback.x, fallback.y, size),
      };
    }

    targets[index] = { x: chosen.x, y: chosen.y };
    placed.push(chosen.box);
  });

  layoutTargets = targets;
  return targets;
}

function layoutFits(targets) {
  if (targets.length !== phraseNodes.length || targets.some((target) => !target)) return false;
  const sizes = measurePhrases();
  const gap = isMobile() ? 4 : 8;
  const boxes = targets.map((target, index) => phraseBox(target.x, target.y, sizes[index]));
  for (let i = 0; i < boxes.length; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      if (boxesOverlap(boxes[i], boxes[j], gap)) return false;
    }
  }
  return true;
}

function layoutPhrasesFitted() {
  const root = document.documentElement;
  let size = isMobile() ? 0.62 : 0.92;
  let targets = [];

  for (let attempt = 0; attempt < 8; attempt += 1) {
    root.style.setProperty("--phrase-size", `${size}rem`);
    targets = layoutPhrases();
    if (layoutFits(targets)) return targets;
    size = Math.max(0.46, size - 0.06);
  }

  return targets;
}

function setPhrasePosition(el, x, y, opacity) {
  el.style.left = `${x}%`;
  el.style.top = `${y}%`;
  el.style.opacity = String(opacity);
}

function entryFromOutside(target, size, index) {
  const mode = index % 8;
  const driftX = rand(-8, 8);
  const driftY = rand(-8, 8);

  if (mode === 0) return { x: -12, y: Math.min(92, Math.max(8, target.y + driftY)) };
  if (mode === 1) return { x: 112, y: Math.min(92, Math.max(8, target.y + driftY)) };
  if (mode === 2) return { x: Math.min(92, Math.max(8, target.x + driftX)), y: -12 };
  if (mode === 3) return { x: Math.min(92, Math.max(8, target.x + driftX)), y: 112 };
  if (mode === 4) return { x: -14, y: -14 };
  if (mode === 5) return { x: 114, y: -14 };
  if (mode === 6) return { x: -14, y: 114 };
  return { x: 114, y: 114 };
}

function revealAndSpread() {
  const targets = layoutPhrasesFitted();
  const sizes = measurePhrases();
  const count = Math.max(1, phraseNodes.length - 1);

  phraseNodes.forEach((el, index) => {
    const target = targets[index] || { x: 50, y: 50 };
    const start = entryFromOutside(target, sizes[index] || { w: 80, h: 18 }, index);
    el.classList.remove("is-settled");
    setPhrasePosition(el, start.x, start.y, 1);
  });

  phrasesEl.classList.add("is-visible");

  phraseNodes.forEach((el, index) => {
    const target = targets[index] || { x: 50, y: 50 };
    const start = entryFromOutside(target, sizes[index] || { w: 80, h: 18 }, index);
    const delay = Math.round((index / count) * 2800);
    const duration = Math.max(6200, SPREAD_MS - delay);

    el.animate(
      [
        { left: `${start.x}%`, top: `${start.y}%`, opacity: 1 },
        { left: `${target.x}%`, top: `${target.y}%`, opacity: 1 },
      ],
      {
        duration,
        delay,
        easing: "cubic-bezier(0.16, 0.84, 0.32, 1)",
        fill: "forwards",
      }
    ).finished.then(() => {
      setPhrasePosition(el, target.x, target.y, 1);
      el.classList.add("is-settled");
    }).catch(() => {
      setPhrasePosition(el, target.x, target.y, 1);
      el.classList.add("is-settled");
    });
  });
}

function reflowPhrases() {
  if (!started) return;
  const targets = layoutPhrasesFitted();
  phraseNodes.forEach((el, index) => {
    const target = targets[index];
    if (!target) return;
    el.getAnimations().forEach((animation) => animation.cancel());
    setPhrasePosition(el, target.x, target.y, 1);
    el.classList.add("is-settled");
  });
}

function createPlaceholderSvg(index, title) {
  const palettes = [
    ["#ffd0d6", "#c81e3a", "#4a0712"],
    ["#ffe0c8", "#d4483a", "#3d0a14"],
    ["#ffd6e8", "#b5173a", "#2f0610"],
    ["#ffe8d6", "#e05a4f", "#4a1018"],
    ["#f8d0dc", "#a31232", "#28050c"],
    ["#ffdede", "#c42a45", "#3a0812"],
  ];
  const [light, mid, dark] = palettes[index % palettes.length];
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${light}"/>
          <stop offset="55%" stop-color="${mid}"/>
          <stop offset="100%" stop-color="${dark}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#g)"/>
      <circle cx="400" cy="430" r="150" fill="rgba(255,255,255,0.12)"/>
      <path d="M400 560 C250 450 250 320 340 300 C380 290 400 330 400 330 C400 330 420 290 460 300 C550 320 550 450 400 560 Z" fill="rgba(255,248,246,0.88)"/>
      <text x="400" y="760" text-anchor="middle" fill="#fff8f6" font-family="Georgia, serif" font-size="42">${title}</text>
      <text x="400" y="820" text-anchor="middle" fill="rgba(255,248,246,0.75)" font-family="Georgia, serif" font-size="24">foto ${index + 1}</text>
    </svg>
  `)}`;
}

function preloadGalleryPhotos() {
  GALLERY.forEach((item) => {
    const image = new Image();
    image.decoding = "async";
    image.src = item.src;
    preloadedPhotos.push(image);
  });
}

function buildGallery() {
  slidesEl.dataset.format = "portrait";
  slidesEl.innerHTML = "";
  GALLERY.forEach((item, index) => {
    const slide = document.createElement("figure");
    slide.className = `slide slide-${item.group}`;
    slide.dataset.group = item.group;
    const img = document.createElement("img");
    img.src = item.src;
    img.loading = "eager";
    img.decoding = "async";
    img.alt = `${item.caption} (${item.file})`;
    img.dataset.file = item.file;
    img.addEventListener("error", () => {
      if (item.fallback && img.src.indexOf(item.fallback) === -1) {
        img.src = item.fallback;
        return;
      }
      img.src = createPlaceholderSvg(index, item.caption);
    });
    slide.appendChild(img);
    slidesEl.appendChild(slide);
  });
}

function showSlide(index) {
  const slides = [...slidesEl.querySelectorAll(".slide")];
  const previous = galleryIndex;
  galleryIndex = index;
  slides.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === index);
    slide.classList.toggle("is-leaving", i === previous && previous !== index);
  });
  const item = GALLERY[index];
  captionEl.textContent = item.caption;
  if (kickerEl) {
    kickerEl.textContent =
      item.group === "smile"
        ? "os sorrisos"
        : item.group === "outing"
          ? "nossos passeios"
          : item.group === "halloween"
            ? "Halloween"
            : item.group === "trip"
              ? "Florianópolis"
              : "o começo";
  }
  gallery.dataset.group = item.group;
}

function renderFinaleMessage() {
  if (!finaleEl) return;
  const body = finaleEl.querySelector("#finaleMessage");
  if (!body) return;
  body.innerHTML = "";
  FINALE_PARAGRAPHS.forEach((paragraph) => {
    const line = document.createElement("p");
    line.className = "finale-paragraph";
    paragraph.split(/\s+/).forEach((word, index, words) => {
      const span = document.createElement("span");
      span.className = "finale-word";
      span.textContent = word;
      line.appendChild(span);
      if (index < words.length - 1) line.appendChild(document.createTextNode(" "));
    });
    body.appendChild(line);
  });
}

function revealFinaleWords() {
  if (!finaleEl) return;
  const lines = [...finaleEl.querySelectorAll(".finale-paragraph")];
  lines.forEach((line, index) => {
    line.classList.remove("is-shown");
    window.setTimeout(() => line.classList.add("is-shown"), 350 + index * 850);
  });
}

function showFinale() {
  if (!finaleEl) return;
  window.clearInterval(galleryTimer);
  renderFinaleMessage();
  const frame = gallery.querySelector(".gallery-frame");
  if (frame) frame.hidden = true;
  finaleEl.hidden = false;
  requestAnimationFrame(() => {
    finaleEl.classList.add("is-visible");
    revealFinaleWords();
  });
}

function startGallery() {
  gallery.hidden = false;
  galleryIndex = -1;
  requestAnimationFrame(() => gallery.classList.add("is-visible"));
  showSlide(0);
  galleryTimer = window.setInterval(() => {
    if (galleryIndex >= GALLERY.length - 1) {
      showFinale();
      return;
    }
    const previous = galleryIndex;
    showSlide(galleryIndex + 1);
    window.setTimeout(() => {
      const leaving = slidesEl.querySelectorAll(".slide")[previous];
      if (leaving) leaving.classList.remove("is-leaving");
    }, 1200);
  }, SLIDE_MS);
}

function pauseYouTubeIfIdle() {
  if (started || youtubePriming || !youtubePlayer || typeof youtubePlayer.pauseVideo !== "function") {
    return;
  }
  youtubePlayer.pauseVideo();
  youtubePlayer.mute();
}

function currentYouTubeTime() {
  if (!youtubePlayer || typeof youtubePlayer.getCurrentTime !== "function") return null;
  const time = youtubePlayer.getCurrentTime();
  return typeof time === "number" && Number.isFinite(time) ? time : null;
}

function isNearVocalStart() {
  const time = currentYouTubeTime();
  return time !== null && Math.abs(time - YOUTUBE_VOCAL_START) <= 1.25;
}

function updateMusicToggle() {
  if (!musicToggle) return;
  musicToggle.hidden = !started;
  musicToggle.textContent = musicPaused ? "Retomar" : "Pausar";
  musicToggle.setAttribute("aria-pressed", musicPaused ? "true" : "false");
  musicToggle.setAttribute("aria-label", musicPaused ? "Retomar música" : "Pausar música");
}

function toggleMusic() {
  if (!started || !youtubePlayer || typeof youtubePlayer.pauseVideo !== "function") return;
  if (musicPaused) {
    musicPaused = false;
    youtubePlayer.unMute();
    applyMusicVolume();
    youtubePlayer.playVideo();
  } else {
    musicPaused = true;
    youtubePlayer.pauseVideo();
  }
  updateMusicToggle();
}

function playYouTubeNow() {
  if (!youtubeReady || !youtubePlayer) {
    youtubePlayPending = true;
    loadYouTubeApi();
    return;
  }
  if (musicPaused) return;
  youtubePlayPending = false;
  youtubePriming = false;
  youtubePlayer.unMute();
  applyMusicVolume();
  if (!isNearVocalStart()) {
    youtubePlayer.seekTo(YOUTUBE_VOCAL_START, true);
  }
  youtubePlayer.playVideo();
}

function primeYouTubeBuffer() {
  if (started || youtubePrimed || youtubePriming || !youtubeReady || !youtubePlayer) return;
  youtubePriming = true;
  youtubePlayer.mute();
  if (!isNearVocalStart()) {
    youtubePlayer.seekTo(YOUTUBE_VOCAL_START, true);
  }
  youtubePlayer.playVideo();
  window.setTimeout(() => {
    if (started || !youtubePlayer) {
      youtubePriming = false;
      return;
    }
    youtubePlayer.pauseVideo();
    youtubePlayer.mute();
    if (!isNearVocalStart()) {
      youtubePlayer.seekTo(YOUTUBE_VOCAL_START, true);
    }
    youtubePriming = false;
    youtubePrimed = true;
  }, 1400);
}

function createYouTubePlayer() {
  if (youtubePlayer || !youtubeHost || !window.YT || !window.YT.Player) return;
  const playerVars = {
    autoplay: 0,
    playsinline: 1,
    rel: 0,
    modestbranding: 1,
    controls: 0,
    disablekb: 1,
    fs: 0,
    loop: 1,
    playlist: YOUTUBE_ID,
    enablejsapi: 1,
    start: YOUTUBE_VOCAL_START,
  };
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    playerVars.origin = window.location.origin;
  }
  youtubePlayer = new window.YT.Player(youtubeHost, {
    videoId: YOUTUBE_ID,
    width: 240,
    height: 240,
    playerVars,
    events: {
      onReady: (event) => {
        youtubeReady = true;
        event.target.mute();
        if (started || youtubePlayPending) {
          playYouTubeNow();
          return;
        }
        event.target.cueVideoById({
          videoId: YOUTUBE_ID,
          startSeconds: YOUTUBE_VOCAL_START,
        });
      },
      onStateChange: (event) => {
        if (!started) {
          if (event.data === window.YT.PlayerState.CUED) {
            primeYouTubeBuffer();
          }
          if (event.data === window.YT.PlayerState.PLAYING && !youtubePriming) {
            event.target.pauseVideo();
            event.target.mute();
          }
          return;
        }
        if (musicPaused && event.data === window.YT.PlayerState.PLAYING) {
          event.target.pauseVideo();
          return;
        }
        if (!musicPaused && event.data === window.YT.PlayerState.ENDED) {
          event.target.seekTo(YOUTUBE_VOCAL_START, true);
          event.target.playVideo();
        }
      },
    },
  });
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) {
    createYouTubePlayer();
    return;
  }
  const previousReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    if (typeof previousReady === "function") previousReady();
    createYouTubePlayer();
  };
  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }
}

function applyMusicVolume() {
  if (!youtubePlayer || typeof youtubePlayer.setVolume !== "function") return;
  youtubePlayer.setVolume(musicVolume);
  if (!started || musicPaused) return;
  if (musicVolume === 0 && typeof youtubePlayer.mute === "function") {
    youtubePlayer.mute();
  } else if (typeof youtubePlayer.unMute === "function") {
    youtubePlayer.unMute();
  }
}

function setMusicVolume(value) {
  const next = Math.max(0, Math.min(100, Number(value)));
  musicVolume = Number.isFinite(next) ? next : 100;
  if (volumeSlider && String(volumeSlider.value) !== String(musicVolume)) {
    volumeSlider.value = String(musicVolume);
  }
  applyMusicVolume();
}

function createHeartParticles() {
  if (!heartParticles) return;
  heartParticles.innerHTML = "";
  const count = window.innerWidth < 700 ? 12 : 18;
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = "♥";
    heart.style.left = `${4 + Math.random() * 92}%`;
    heart.style.setProperty("--heart-size", `${(0.62 + Math.random() * 0.7).toFixed(2)}rem`);
    heart.style.setProperty("--heart-duration", `${(9 + Math.random() * 7).toFixed(2)}s`);
    heart.style.setProperty("--heart-delay", `${(-Math.random() * 12).toFixed(2)}s`);
    heart.style.setProperty("--heart-drift", `${(Math.random() * 36 - 18).toFixed(1)}px`);
    heartParticles.appendChild(heart);
  }
}

function startMusic() {
  playYouTubeNow();
}

function startExperience() {
  if (started) return;
  started = true;
  document.body.classList.add("is-started");
  loveBtn.classList.add("is-started");
  if (loveHint) loveHint.classList.add("is-started");
  startMusic();
  updateMusicToggle();
  revealAndSpread();

  window.setTimeout(() => {
    startGallery();
  }, SPREAD_MS + 500);
}

createPhrases();
createHeartParticles();
preloadGalleryPhotos();
buildGallery();
renderFinaleMessage();
loadYouTubeApi();
window.setInterval(pauseYouTubeIfIdle, 800);

loveBtn.addEventListener("click", startExperience);
if (loveHint) loveHint.addEventListener("click", startExperience);
if (musicToggle) {
  musicToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleMusic();
  });
}
if (volumeSlider) {
  volumeSlider.addEventListener("input", (event) => {
    event.stopPropagation();
    setMusicVolume(event.target.value);
  });
}
window.addEventListener("resize", () => {
  window.clearTimeout(window.__phraseResizeTimer);
  window.__phraseResizeTimer = window.setTimeout(reflowPhrases, 120);
});
