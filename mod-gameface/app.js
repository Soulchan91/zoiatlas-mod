/* ZoiAtlas — app.js
   Onglets, accordéons (encarts jaunes), sélection de hashtags, thèmes.
   window.js et scrollbar.js sont générés par uimod_scaffold : ne pas modifier.
*/

(function () {
  var tabs = document.querySelectorAll("#tabs .tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
      for (var k = 0; k < tabs.length; k++) { tabs[k].className = "tab"; }
      this.className = "tab active";
      var pages = document.querySelectorAll(".tab-page");
      for (var m = 0; m < pages.length; m++) { pages[m].className = "tab-page hidden"; }
      document.getElementById("tab-" + this.getAttribute("data-tab")).className = "tab-page";
      document.getElementById("content").scrollTop = 0;
    });
  }

  var accs = document.querySelectorAll(".acc-head");
  for (var a = 0; a < accs.length; a++) {
    accs[a].addEventListener("click", function () {
      var acc = this.parentElement;
      if (acc.className.indexOf("open") !== -1) {
        acc.className = "acc";
      } else {
        acc.className = "acc open";
      }
    });
  }

  var tags = document.querySelectorAll(".tag");
  for (var t = 0; t < tags.length; t++) {
    tags[t].addEventListener("click", function () {
      if (this.className.indexOf("sel") !== -1) {
        this.className = "tag";
      } else {
        this.className = "tag sel";
      }
    });
  }

  var themeBtns = document.querySelectorAll("#theme-seg button");
  for (var th = 0; th < themeBtns.length; th++) {
    themeBtns[th].addEventListener("click", function () {
      for (var x = 0; x < themeBtns.length; x++) { themeBtns[x].className = ""; }
      this.className = "on";
      if (typeof zoiatlasApplyTheme === "function") { zoiatlasApplyTheme(this.getAttribute("data-theme")); }
    });
  }
})();
