function getBasePath() {
    // Se estiver em /pages/..., precisa voltar 1 nível
    return window.location.pathname.includes("/pages/") ? "../" : "";
  }

  function loadPartial(id, url, onDone) {
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`Erro ao carregar ${url}`);
        return res.text();
      })
      .then(html => {
        document.getElementById(id).innerHTML = html;
        if (typeof onDone === "function") onDone();
      })
      .catch(err => console.error(err));
  }

  // Ativa o menu hambúrguer (mobile) e marca o link da página atual
  function initHeader() {
    const burger = document.querySelector(".rb-burger");
    const mobile = document.querySelector(".rb-mobile-menu");

    if (burger && mobile) {
      burger.addEventListener("click", () => {
        const isHidden = mobile.hasAttribute("hidden");
        if (isHidden) {
          mobile.removeAttribute("hidden");
        } else {
          mobile.setAttribute("hidden", "");
        }
        burger.setAttribute("aria-expanded", isHidden ? "true" : "false");
      });
    }

    // Marca o link ativo comparando o nome do arquivo atual
    const current = (window.location.pathname.split("/").pop() || "indexvn.html");
    document.querySelectorAll(".rb-menu a, .rb-mobile-menu a").forEach(link => {
      const href = (link.getAttribute("href") || "").split("/").pop();
      if (href && href === current && !link.classList.contains("rb-logo")) {
        link.classList.add("is-active");
      }
    });
  }

  // Injeta logo/ano/scroll-top do footer (scripts inline não rodam via innerHTML)
  function initFooter(base) {
    const logoImg = document.getElementById("rb-footer-logo-img");
    const logoLink = document.getElementById("rb-footer-logo-link");
    if (logoImg && !logoImg.getAttribute("src")) {
      logoImg.src = base + "assets/img/fotos-originais/novalogo_paraMudarCor.png";
    }
    if (logoLink) {
      logoLink.href = base + "pages/indexvn.html";
    }

    const yearEl = document.getElementById("rb-footer-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }

    const scrollTopBtn = document.getElementById("rb-scroll-top-btn");
    if (scrollTopBtn) {
      window.addEventListener("scroll", () => {
        scrollTopBtn.classList.toggle("visible", window.pageYOffset > 300);
      });
      scrollTopBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const base = getBasePath();
    // Verificar se os elementos existem antes de tentar carregar
    const headerEl = document.getElementById("site-header");
    const footerEl = document.getElementById("site-footer");

    if (headerEl) {
      loadPartial("site-header", `${base}partials/header.html`, initHeader);
    }

    if (footerEl) {
      loadPartial("site-footer", `${base}partials/footer.html`, () => initFooter(base));
    }
  });
