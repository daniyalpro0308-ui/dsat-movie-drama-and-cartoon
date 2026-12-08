// DSAT Movie Drama and Cartoon — builds the library from dramas.js + content.js + extra.js
// Every title plays an official, free, full video (YouTube embeds from the owners' channels).
// yt = [ season1: [[videoId, label], ...], season2: [...] ]
// lng = "en" (English audio) | "ur" (Urdu/Hindi audio) | "jp" (Japanese, English subtitles)

const GENRES = {
  funny: { name: "Funny", ico: "😂", ur: "Comedy" },
  horror: { name: "Horror", ico: "👻", ur: "Darawni" },
  action: { name: "Action", ico: "💥", ur: "Action" },
};
const LANG_NAME = { en: "English", ur: "Urdu / Hindi", jp: "Japanese • Eng Sub" };

// ===== MOVIES — full feature films (Funny / Horror / Action) =====
const MOVIES = NEW_MOVIES.map((m) => ({
  title: m.title, year: m.year, g: m.g, lng: m.lng, lang: LANG_NAME[m.lng], src: m.ch,
  cat: GENRES[m.g].name + " Movies", genre: GENRES[m.g].name + " • Full Movie", rating: null, len: m.len,
  desc: `${GENRES[m.g].ico} ${GENRES[m.g].name} movie (${m.year}) — poori film, ${LANG_NAME[m.lng]} mein. Official free upload: ${m.ch}.`,
  yt: [[[m.id, "Full Movie"]]],
}));

// ===== DRAMA 1 — single-part dramas (no episodes): telefilms & one-off stories =====
const DRAMA1 = TELEFILMS.map((m) => ({
  title: m.title, year: m.year, g: m.g, lng: m.lng, lang: LANG_NAME[m.lng], src: m.ch,
  cat: GENRES[m.g].name + " Dramas", genre: GENRES[m.g].name + " • Single Drama", rating: null, len: m.len,
  desc: `${GENRES[m.g].ico} ${GENRES[m.g].name} drama — ek hi hisse mein poori kahani (koi episodes nahi). ${LANG_NAME[m.lng]} • ${m.ch}.`,
  yt: [[[m.id, "Full Drama"]]],
}));

// ===== CARTOONS — Blender open movies =====
const CARTOONS = REAL_CARTOONS.map((c) => ({
  title: c.title, year: c.year, cat: "Blender Open Movies", genre: c.genre, rating: null, lng: "en", lang: "English",
  src: "Blender Studio", len: c.len, desc: c.desc + " (Blender Studio — free open movie)",
  yt: [[[c.id, "Full Film"]]],
}));

// ===== DRAMA 2 — dramas with full episodes (Urdu + English) =====
const DRAMAS = [
  ...REAL_DRAMAS.map((x) => ({
    title: x.title, year: x.year, cat: x.ch, genre: x.genre, rating: null, lng: "ur", lang: "Urdu", src: x.ch,
    len: x.eps.length + " Episodes",
    desc: (x.cast ? "Starring " + x.cast + ". " : "") + x.ch + " ka official drama — " + x.eps.length + " poori episodes.",
    s: [x.eps.length], yt: [x.eps], em: 40,
  })),
  ...EN_DRAMAS.map((x) => {
    const total = x.seasons.reduce((n, s) => n + s.eps.length, 0);
    return {
      title: x.title, year: x.year, cat: "English Dramas", genre: x.genre, rating: null, lng: "en", lang: "English", src: x.ch,
      len: x.seasons.length > 1 ? `${x.seasons.length} Seasons • ${total} Ep` : `${total} Episodes`,
      desc: (x.cast ? "Featuring " + x.cast + ". " : "") + "English drama series — " + total + " full episodes from the official channel (" + x.ch + ").",
      s: x.seasons.map((s) => s.eps.length), seasonNames: x.seasons.map((s) => s.name), yt: x.seasons.map((s) => s.eps), em: 30,
    };
  }),
];

// ===== ANIME — Muse Asia / TMS official (Eng Sub + English Dub) =====
const ANIME = [...EN_ANIME, ...REAL_ANIME].map((a) => {
  const total = a.seasons.reduce((n, s) => n + s.eps.length, 0);
  const dub = /Dub/.test(a.title);
  return {
    title: a.title, year: a.year, cat: dub ? "English Dub Anime" : a.seasons.length > 1 ? "Multi-Season Anime" : "New Season Anime",
    genre: a.genre, rating: null, lng: dub ? "en" : "jp", lang: dub ? "English Dub" : "Japanese • Eng Sub",
    src: /Sonic/.test(a.title) ? "TMS Anime" : "Muse Asia",
    len: a.seasons.length > 1 ? `${a.seasons.length} Seasons • ${total} Ep` : `${total} Episodes`,
    desc: a.desc, s: a.seasons.map((s) => s.eps.length), seasonNames: a.seasons.map((s) => s.name),
    yt: a.seasons.map((s) => s.eps), em: 24,
  };
});

MOVIES.forEach((m, i) => { m.type = "movie"; m.id = "m" + i; });
DRAMA1.forEach((m, i) => { m.type = "tele"; m.id = "t" + i; });
CARTOONS.forEach((c, i) => { c.type = "cartoon"; c.id = "c" + i; });
DRAMAS.forEach((d, i) => { d.type = "drama"; d.id = "d" + i; });
ANIME.forEach((a, i) => { a.type = "anime"; a.id = "a" + i; });
const ALL = [...MOVIES, ...DRAMA1, ...DRAMAS, ...ANIME, ...CARTOONS];

// Fallback only (not used by any title now)
const DEMO_VIDEOS = [
  "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm.720p.vp9.webm",
];
const BACKUP_VIDEOS = [];
