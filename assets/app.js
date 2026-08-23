// Dr. Sunny Joshi, BAMS - Interactive Web Application Logic

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  // 2. Interactive Dosha Quiz Calculator
  const quizForm = document.getElementById("dosha-quiz-form");
  const quizResult = document.getElementById("quiz-result");
  const resultIcon = document.getElementById("result-icon");
  const resultTitle = document.getElementById("result-title");
  const resultDesc = document.getElementById("result-desc");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const formData = new FormData(quizForm);
      const scores = { vata: 0, pitta: 0, kapha: 0 };
      
      for (const [key, val] of formData.entries()) {
        if (scores[val] !== undefined) {
          scores[val]++;
        }
      }

      // Determine dominant dosha
      let dominant = "vata";
      let maxScore = scores.vata;
      if (scores.pitta > maxScore) {
        dominant = "pitta";
        maxScore = scores.pitta;
      }
      if (scores.kapha > maxScore) {
        dominant = "kapha";
      }

      // Display customized advice
      quizResult.classList.remove("hidden");
      if (dominant === "vata") {
        resultIcon.textContent = "💨";
        resultTitle.textContent = "Your Dominant Constitution: Vata (Air & Space)";
        resultDesc.textContent = "You show signs of Vata imbalance: variable digestion, irregular sleep, dry skin, and nervous system overactivation. Prioritize warm, grounding cooked meals, healthy fats (Ghee/Sesame), and a steady daily routine.";
      } else if (dominant === "pitta") {
        resultIcon.textContent = "🔥";
        resultTitle.textContent = "Your Dominant Constitution: Pitta (Fire & Water)";
        resultDesc.textContent = "You show high Pitta activity: intense metabolism, tendency toward acid reflux, inflammation, and heat sensitivity. Favor cooling herbs (Brahmi, Shatavari, Coriander), avoid excess chili/fried foods, and practice cooling breathwork.";
      } else {
        resultIcon.textContent = "🌱";
        resultTitle.textContent = "Your Dominant Constitution: Kapha (Earth & Water)";
        resultDesc.textContent = "You show Kapha dominance: heavy digestion, steady stamina, and tendency toward congestion or sluggishness. Favor pungent spices (Ginger, Black Pepper, Triphala), light warm meals, and daily vigorous exercise.";
      }

      quizResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  // 3. Herb Encyclopedia Category Filtering
  const filterBtns = document.querySelectorAll(".herb-filter-btn");
  const herbCards = document.querySelectorAll(".herb-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      // Update button active styles
      filterBtns.forEach(b => {
        b.classList.remove("bg-amber-500", "text-slate-950", "font-bold");
        b.classList.add("bg-emerald-950", "border", "border-emerald-800", "text-slate-300");
      });
      btn.classList.remove("bg-emerald-950", "border", "border-emerald-800", "text-slate-300");
      btn.classList.add("bg-amber-500", "text-slate-950", "font-bold");

      // Filter cards
      herbCards.forEach(card => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 4. Consultation Booking Form Submission & WhatsApp Forwarding
  const bookingForm = document.getElementById("booking-form");
  const bookingSuccess = document.getElementById("booking-success");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("patient-name").value.trim();
      const phone = document.getElementById("patient-phone").value.trim();
      const email = document.getElementById("patient-email").value.trim();
      const pkg = document.getElementById("patient-package").value;
      const notes = document.getElementById("patient-notes").value.trim();

      // Form notification feedback
      bookingForm.classList.add("hidden");
      if (bookingSuccess) {
        bookingSuccess.classList.remove("hidden");
      }

      // Pre-fill WhatsApp message option
      const message = `Hello Dr. Sunny Joshi, I would like to book a consultation.\n\n*Name:* ${name}\n*Package:* ${pkg}\n*Email:* ${email}\n*Phone:* ${phone}\n*Health Notes:* ${notes || "N/A"}`;
      const encodedMsg = encodeURIComponent(message);
      
      console.log("Appointment Request:", { name, phone, email, pkg, notes });
    });
  }
});
