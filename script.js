document.documentElement.classList.remove("no-js");

const body = document.body;
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");
const contrastToggles = Array.from(
  document.querySelectorAll("[data-contrast-toggle]"),
);
const langToggles = Array.from(document.querySelectorAll("[data-lang-toggle]"));
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Закрыть меню" : "Открыть меню",
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    });
  });

  window.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Открыть меню");
    }
  });
}

if (contrastToggles.length) {
  contrastToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const nextMode =
        body.getAttribute("data-contrast") === "high" ? "default" : "high";
      const nextText =
        nextMode === "high" ? "Обычная версия" : "Версия для слабовидящих";

      if (nextMode === "high") {
        body.setAttribute("data-contrast", "high");
      } else {
        body.removeAttribute("data-contrast");
      }

      contrastToggles.forEach((button) => {
        button.textContent = nextText;
      });
    });
  });
}

if (langToggles.length) {
  const states = ["RU / BY / EN", "BY / EN / RU", "EN / RU / BY"];
  let stateIndex = 0;

  langToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      stateIndex = (stateIndex + 1) % states.length;
      langToggles.forEach((button) => {
        button.textContent = states[stateIndex];
      });
    });
  });
}

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        setActiveLink(entry.target.id);
      });
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: 0.15,
    },
  );

  sections.forEach((section) => observer.observe(section));
} else if (sections.length) {
  const syncActiveSection = () => {
    const offset = window.scrollY + window.innerHeight * 0.35;
    let currentSection = sections[0];

    sections.forEach((section) => {
      if (section.offsetTop <= offset) {
        currentSection = section;
      }
    });

    setActiveLink(currentSection.id);
  };

  syncActiveSection();
  window.addEventListener("scroll", syncActiveSection, { passive: true });
  window.addEventListener("resize", syncActiveSection);
}
