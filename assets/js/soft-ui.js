// Soft-UI skin: one raised thumb in the menu track. It rests on the current
// page's link and slides to whichever link is hovered. Styles: assets/css/soft-ui.css
(function () {
  var nav = document.querySelector(".top-bar-section ul.left");
  if (!nav) return;
  var links = [].slice.call(nav.querySelectorAll(":scope > li:not(.has-form) > a"));
  var here = nav.querySelector(":scope > li.active > a");
  // the theme does not mark "Home" on the home page, so match the address too
  if (!here) {
    var path = location.pathname.replace(/index\.html$/, "");
    here = links.filter(function (a) {
      return a.host === location.host && a.pathname === path;
    })[0];
  }
  var thumb = document.createElement("li");
  thumb.className = "su-thumb";
  thumb.setAttribute("aria-hidden", "true");
  nav.insertBefore(thumb, nav.firstChild);
  nav.classList.add("su-js");

  function moveTo(a) {
    thumb.style.opacity = a ? 1 : 0;
    if (!a) return;
    var n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    thumb.style.width = r.width + "px";
    thumb.style.height = r.height + "px";
    thumb.style.transform = "translate(" + (r.left - n.left) + "px," + (r.top - n.top) + "px)";
  }
  links.forEach(function (a) {
    a.addEventListener("mouseenter", function () { moveTo(a); });
  });
  nav.addEventListener("mouseleave", function () { moveTo(here); });
  window.addEventListener("resize", function () { moveTo(here); });
  window.addEventListener("load", function () { moveTo(here); });
  moveTo(here);
})();
