/* ZoiAtlas — theme.js
   Gameface gère les variables CSS (sauf @keyframes et raccourcis) :
   le changement de theme se fait donc en réécrivant les variables --za-* sur :root.
   Toutes les valeurs sont en dur ici, comme dans le template scaffold.
*/

var ZOIATLAS_THEMES = {
  "sombre": {
    "--za-bg": "#0b1026",
    "--za-bg-top": "#1c2a63",
    "--za-panel": "#141d42",
    "--za-panel2": "#1a2550",
    "--za-line": "#2c3a72",
    "--za-gold": "#f5c542",
    "--za-gold-soft": "rgba(245, 197, 66, 0.14)",
    "--za-gold-glow": "rgba(245, 197, 66, 0.35)",
    "--za-txt": "#e8ecff",
    "--za-dim": "#9aa6d6",
    "--za-violet": "#7b5cff",
    "--za-violet-soft": "rgba(123, 92, 255, 0.18)",
    "--za-violet-line": "rgba(123, 92, 255, 0.5)",
    "--za-red": "#ff6b7a",
    "--za-ink": "#1a1a2e",
    "--za-deep": "rgba(6, 10, 28, 0.55)",
    "--za-black-soft": "rgba(0, 0, 0, 0.25)"
  },
  "nuit-doree": {
    "--za-bg": "#14100a",
    "--za-bg-top": "#3a2c12",
    "--za-panel": "#1f1810",
    "--za-panel2": "#2a2114",
    "--za-line": "#5c4718",
    "--za-gold": "#ffd86b",
    "--za-gold-soft": "rgba(255, 216, 107, 0.14)",
    "--za-gold-glow": "rgba(255, 216, 107, 0.35)",
    "--za-txt": "#fff4dc",
    "--za-dim": "#c9b58a",
    "--za-violet": "#b08cff",
    "--za-violet-soft": "rgba(176, 140, 255, 0.18)",
    "--za-violet-line": "rgba(176, 140, 255, 0.5)",
    "--za-red": "#ff8a94",
    "--za-ink": "#1f1405",
    "--za-deep": "rgba(20, 12, 4, 0.55)",
    "--za-black-soft": "rgba(0, 0, 0, 0.3)"
  },
  "clair": {
    "--za-bg": "#f2f4fc",
    "--za-bg-top": "#ffffff",
    "--za-panel": "#ffffff",
    "--za-panel2": "#e8ecfa",
    "--za-line": "#c3cbe8",
    "--za-gold": "#b8860b",
    "--za-gold-soft": "rgba(184, 134, 11, 0.12)",
    "--za-gold-glow": "rgba(184, 134, 11, 0.3)",
    "--za-txt": "#1a2038",
    "--za-dim": "#5a6590",
    "--za-violet": "#6a4de0",
    "--za-violet-soft": "rgba(106, 77, 224, 0.12)",
    "--za-violet-line": "rgba(106, 77, 224, 0.4)",
    "--za-red": "#d94a5a",
    "--za-ink": "#ffffff",
    "--za-deep": "rgba(232, 236, 250, 0.7)",
    "--za-black-soft": "rgba(26, 32, 56, 0.08)"
  }
};

function zoiatlasApplyTheme(name) {
  var t = ZOIATLAS_THEMES[name];
  if (!t) { return; }
  var root = document.documentElement;
  for (var v in t) {
    root.style.setProperty(v, t[v]);
  }
}
