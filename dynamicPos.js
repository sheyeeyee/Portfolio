document.addEventListener("DOMContentLoaded", function() {
    var header = document.getElementById("header");
    var main = document.getElementById("main");
    if (!header || !main) return;
    
    function adjustMainMargin() {
        var headerHeight = header.offsetHeight; // offsetHeight gets the height including padding of element
        main.style.marginTop = headerHeight + "px";
        document.documentElement.style.setProperty("--header-offset", (headerHeight + 20) + "px");
    }

    // adjust margin on load
    adjustMainMargin();

    // adjust margin on window resize
    window.addEventListener("resize", adjustMainMargin);
    new ResizeObserver(adjustMainMargin).observe(header);

    let previousY = window.scrollY;
    let distance = 0;
    window.addEventListener("scroll", () => {
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        const y = Math.max(0, Math.min(window.scrollY, maxY));
        const delta = y - previousY;
        previousY = y;
        if (y === 0) {
            header.classList.remove("header-hidden");
            distance = 0;
            return;
        }
        if (delta * distance < 0) distance = 0;
        distance += delta;
        if (Math.abs(distance) >= 12) {
            header.classList.toggle("header-hidden", distance > 0);
            distance = 0;
        }
    }, { passive: true });

    header.addEventListener("focusin", () => header.classList.remove("header-hidden"));
});
