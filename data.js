// Данные учеников — считаны с постеров из Results.zip.
// fx/fy — где на постере лицо (в %), чтобы красиво кадрировать.
window.STUDENTS = [
  { id: "45",   first: "Sabina",      last: "",              band: 8.0, age: null, fx: 60, fy: 36 },
  { id: "6743", first: "Mubarak",     last: "",              band: 8.0, age: null, fx: 48, fy: 31 },
  { id: "6747", first: "Miraziz",     last: "",              band: 8.0, age: null, fx: 52, fy: 29 },
  { id: "6748", first: "Shaxina",     last: "",              band: 8.0, age: 16,   fx: 65, fy: 34 },
  { id: "6749", first: "O'quvchimiz", last: "",              band: 8.0, age: 14,   fx: 62, fy: 34, noName: true },
  { id: "40",   first: "Otabek",      last: "Abduroximov",   band: 7.5, age: 15,   fx: 50, fy: 31 },
  { id: "6737", first: "Akramjon",    last: "Alibekov",      band: 7.5, age: null, fx: 52, fy: 30 },
  { id: "6744", first: "Alisher",     last: "",              band: 7.5, age: null, fx: 50, fy: 35 },
  { id: "6745", first: "Dilshodbek",  last: "Aliyev",        band: 7.5, age: null, fx: 33, fy: 35 },
  { id: "6751", first: "Farida",      last: "",              band: 7.5, age: null, fx: 50, fy: 37 },
  { id: "6752", first: "O'quvchimiz", last: "",              band: 7.5, age: null, fx: 50, fy: 31, noName: true },
  { id: "6736", first: "Ziyodaxon",   last: "Karimova",      band: 7.0, age: null, fx: 50, fy: 32 },
  { id: "6740", first: "Yusufbek",    last: "",              band: 7.0, age: null, fx: 50, fy: 36 },
  { id: "6741", first: "Xumoyunxon",  last: "Sirochev",      band: 7.0, age: null, fx: 50, fy: 35 },
  { id: "6742", first: "Egamberdi",   last: "Ortiqov",       band: 7.0, age: null, fx: 48, fy: 37 },
  { id: "6746", first: "Munavvara",   last: "",              band: 7.0, age: null, fx: 35, fy: 34 },
  { id: "6750", first: "Nigora",      last: "Khayitboyeva",  band: 7.0, age: null, fx: 47, fy: 35 },
  { id: "6773", first: "Agzam",       last: "Ubaydullayev",  band: 7.0, age: null, fx: 68, fy: 34 },
];

(function () {
  const S = window.STUDENTS;
  S.forEach((s) => {
    s.img = "img/" + s.id + ".jpg";
    s.full = s.last ? s.first + " " + s.last : s.first;
    s.bandStr = s.band.toFixed(1);
  });
  window.STATS = {
    total: S.length,
    avg: (S.reduce((a, s) => a + s.band, 0) / S.length).toFixed(2),
    count: (b) => S.filter((s) => s.band === b).length,
    max: Math.max(...S.map((s) => s.band)),
  };
  // Кадрированное лицо: <div class="face">…</div>
  window.faceHTML = (s, zoom = 1.7) =>
    `<div class="face"><img src="${s.img}" alt="${s.full}" loading="lazy" style="object-position:${s.fx}% ${s.fy}%;transform-origin:${s.fx}% ${s.fy}%;transform:scale(${zoom})"></div>`;
})();
