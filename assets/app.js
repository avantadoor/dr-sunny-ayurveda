// Dr. Sunny Joshi, BAMS — interaction logic. No patient data leaves the browser except through the visitor's email app.

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      mobileNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      mobileNav.classList.toggle("is-open", !open);
    });

    mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  }

  // Dosha check — scoring and advice are unchanged from the original site.
  const quizForm = document.getElementById("dosha-quiz-form");
  const quizResult = document.getElementById("quiz-result");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const scores = { vata: 0, pitta: 0, kapha: 0 };
      for (const [, value] of new FormData(quizForm).entries()) {
        if (scores[value] !== undefined) scores[value]++;
      }

      let dominant = "vata";
      if (scores.pitta > scores[dominant]) dominant = "pitta";
      if (scores.kapha > scores[dominant]) dominant = "kapha";

      if (dominant === "vata") {
        resultTitle.textContent = "Your Dominant Constitution: Vata (Air & Space)";
        resultDesc.textContent = "You show signs of Vata imbalance: variable digestion, irregular sleep, dry skin, and nervous system overactivation. Prioritize warm, grounding cooked meals, healthy fats (Ghee/Sesame), and a steady daily routine.";
      } else if (dominant === "pitta") {
        resultTitle.textContent = "Your Dominant Constitution: Pitta (Fire & Water)";
        resultDesc.textContent = "You show high Pitta activity: intense metabolism, tendency toward acid reflux, inflammation, and heat sensitivity. Favor cooling herbs (Brahmi, Shatavari, Coriander), avoid excess chili/fried foods, and practice cooling breathwork.";
      } else {
        resultTitle.textContent = "Your Dominant Constitution: Kapha (Earth & Water)";
        resultDesc.textContent = "You show Kapha dominance: heavy digestion, steady stamina, and tendency toward congestion or sluggishness. Favor pungent spices (Ginger, Black Pepper, Triphala), light warm meals, and daily vigorous exercise.";
      }

      quizResult.setAttribute("aria-hidden", "false");
      quizResult.classList.add("is-visible");
      quizResult.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    });
  }

  // Package cards preselect the matching option in the booking form.
  const packageSelect = document.getElementById("patient-package");
  document.querySelectorAll("[data-package]").forEach((link) => {
    link.addEventListener("click", () => {
      if (packageSelect) packageSelect.value = link.dataset.package;
    });
  });

  // Herb encyclopedia filters
  const filterButtons = document.querySelectorAll(".filter");
  const herbCards = document.querySelectorAll(".herb-card, .herb");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      herbCards.forEach((card) => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  // Booking request: hand a prefilled email to the visitor's mail app.
  const bookingForm = document.getElementById("booking-form");
  const bookingStatus = document.getElementById("booking-status");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const value = (id) => document.getElementById(id).value.trim();
      const name = value("patient-name");
      const phone = value("patient-phone");
      const email = value("patient-email");
      const pkg = value("patient-package");
      const notes = value("patient-notes");

      const subject = `Consultation request — ${pkg}`;
      const body = [
        "Hello Dr. Sunny Joshi,",
        "",
        "I would like to request a consultation.",
        "",
        `Name: ${name}`,
        `Package: ${pkg}`,
        `Email: ${email}`,
        `WhatsApp number: ${phone}`,
        `Health concerns / goals: ${notes || "N/A"}`,
      ].join("\n");

      const mailto = `mailto:joshisunny82194@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const fallback = document.getElementById("booking-fallback");
      if (fallback) fallback.href = mailto;
      if (bookingStatus) bookingStatus.hidden = false;
      window.location.href = mailto;
    });
  }
});
