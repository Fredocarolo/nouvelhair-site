(function () {
  // Active link
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(a => {
    if (a.getAttribute("href") === path) {
      a.classList.add("active");
    }
  });

  // Mobile menu toggle
  const btn = document.querySelector("[data-menu-btn]");
  const links = document.querySelector("[data-menu-links]");
  if (btn && links) {
    btn.addEventListener("click", () => {
      const isOpen = links.getAttribute("data-open") === "true";
      links.setAttribute("data-open", String(!isOpen));
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  }
    // Lightbox (index gallery)
  const lb = document.getElementById("lightbox");
  if (lb) {
    const lbImg = lb.querySelector(".lightbox__img");
    const lbClose = lb.querySelector(".lightbox__close");

    const openLb = (src, alt) => {
      lbImg.src = src;
      lbImg.alt = alt || "Aperçu photo";
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    const closeLb = () => {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      lbImg.src = "";
      document.body.style.overflow = "";
    };

    document.querySelectorAll("a[data-lightbox]").forEach(a => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const img = a.querySelector("img");
        openLb(a.getAttribute("href"), img ? img.alt : "");
      });
    });

    lbClose.addEventListener("click", closeLb);

    // clic sur fond (mais pas sur l'image)
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });

    // touche Echap
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
    });
  }

})();
