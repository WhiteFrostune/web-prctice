/* 当前区块高亮。
   滚动与偏移全部交给 CSS（html { scroll-padding-top: var(--nav-h) }），
   这里不写 scrollIntoView / scrollTo，避免偏移被算第二遍（那就会重新出现白带）。 */
(function () {
    "use strict";

    var links = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
    if (!links.length) return;

    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var navH = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--nav-h")
    ) || 0;

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var link = byId[entry.target.id];
            if (!link) return;
            links.forEach(function (a) { a.classList.remove("is-active"); });
            link.classList.add("is-active");
        });
    }, {
        rootMargin: "-" + navH + "px 0px -40% 0px",
        threshold: 0
    });

    sections.forEach(function (s) { io.observe(s); });
})();
