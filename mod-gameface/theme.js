/* ZoiAtlas — theme.js
   Palettes en dur (Gameface ne gère pas les variables CSS).
   zoiatlasApplyTheme() bascule les couleurs clés sur les éléments racine.
   Le thème "nuit-doree" correspond au visuel de référence.
*/

var ZOIATLAS_THEMES = {
  "sombre": {
    "bg": "#0b1026", "bgTop": "#1c2a63", "panel": "#141d42", "panel2": "#1a2550",
    "line": "#2c3a72", "gold": "#f5c542", "txt": "#e8ecff", "txtDim": "#9aa6d6",
    "violet": "#7b5cff", "red": "#ff6b7a"
  },
  "nuit-doree": {
    "bg": "#14100a", "bgTop": "#3a2c12", "panel": "#1f1810", "panel2": "#2a2114",
    "line": "#5c4718", "gold": "#ffd86b", "txt": "#fff4dc", "txtDim": "#c9b58a",
    "violet": "#b08cff", "red": "#ff8a94"
  },
  "clair": {
    "bg": "#f2f4fc", "bgTop": "#ffffff", "panel": "#ffffff", "panel2": "#e8ecfa",
    "line": "#c3cbe8", "gold": "#b8860b", "txt": "#1a2038", "txtDim": "#5a6590",
    "violet": "#6a4de0", "red": "#d94a5a"
  }
};

function zoiatlasApplyTheme(name) {
  var t = ZOIATLAS_THEMES[name];
  if (!t) { return; }

  function set(el, styles) {
    if (!el) { return; }
    for (var k in styles) { el.style.setProperty(k, styles[k]); }
  }

  set(document.body, { "background-color": t.bg, "color": t.txt });
  set(document.getElementById("app"), { "background-color": t.bg, "background-image": "linear-gradient(180deg, " + t.bgTop + " 0%, " + t.bg + " 40%)" });
  set(document.getElementById("header"), { "border-bottom-color": t.line });
  set(document.getElementById("logo"), { "color": t.gold });
  set(document.getElementById("logo-sub"), { "color": t.txtDim });
  set(document.getElementById("toolbar"), { "background-color": t.bg, "border-bottom-color": t.line });
  set(document.getElementById("content"), { "background-color": "transparent" });
  set(document.querySelector("footer"), { "background-color": t.bg, "border-top-color": t.line, "color": t.txtDim });

  var tabs = document.querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++) {
    set(tabs[i], { "background-color": t.panel, "color": t.txtDim, "border-color": t.line });
  }
  var active = document.querySelector(".tab.active");
  set(active, { "background-color": t.gold, "color": "#1a1a2e", "border-color": t.gold });

  var chips = document.querySelectorAll(".chip");
  for (var j = 0; j < chips.length; j++) {
    set(chips[j], { "background-color": t.panel, "border-color": t.line, "color": t.txtDim });
    if (chips[j].className.indexOf("on") !== -1) { set(chips[j], { "color": t.gold, "border-color": t.gold }); }
    if (chips[j].className.indexOf("cheat") !== -1) { set(chips[j], { "background-color": t.violet, "color": "#ffffff", "border-color": t.violet }); }
  }

  var sections = document.querySelectorAll(".section, .section h2");
  for (var s = 0; s < sections.length; s++) {
    var isHead = sections[s].tagName === "H2";
    set(sections[s], {
      "background-color": isHead ? t.panel2 : t.panel,
      "border-color": t.line
    });
  }

  var golds = document.querySelectorAll(".gold, .stat b, .profil h3, .clique b");
  for (var g = 0; g < golds.length; g++) { set(golds[g], { "color": t.gold }); }

  var dims = document.querySelectorAll(".sub, .stat span, .note, .hint, .post .time, .post .foot");
  for (var d = 0; d < dims.length; d++) { set(dims[d], { "color": t.txtDim }); }

  var panels2 = document.querySelectorAll(".stat, .day, .event, .clique, .xp, .tag");
  for (var p = 0; p < panels2.length; p++) {
    set(panels2[p], { "background-color": t.panel2, "border-color": t.line });
  }

  var btns = document.querySelectorAll(".btn");
  for (var b = 0; b < btns.length; b++) {
    if (btns[b].className.indexOf("ghost") !== -1) {
      set(btns[b], { "border-color": t.line, "color": t.txtDim, "background-color": "transparent" });
    } else if (btns[b].className.indexOf("danger") !== -1) {
      set(btns[b], { "border-color": t.red, "color": t.red, "background-color": "transparent" });
    } else {
      set(btns[b], { "border-color": t.gold, "color": t.gold });
    }
  }

  var heads = document.querySelectorAll(".acc-head");
  for (var h = 0; h < heads.length; h++) { set(heads[h], { "background-color": t.gold, "color": t.txt }); }

  var selected = document.querySelectorAll(".tag.sel, .seg button.on, .badge");
  for (var v = 0; v < selected.length; v++) {
    set(selected[v], { "background-color": t.gold, "color": "#1a1a2e", "border-color": t.gold });
  }
}
