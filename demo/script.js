// Toggle mobile menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


// Hero Image Slider
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function changeSlide() {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 4000); // change every 4 seconds

// ===== Services: Modal content and open/close =====
const serviceDetails = {
  1: {
    title: "Personal Training",
    text: "Personal training packages include a 1-on-1 assessment, weekly plans, progress tracking, and monthly goal reviews. Perfect for beginners and athletes."
  },
  2: {
    title: "Group Classes",
    text: "High-energy group classes: HIIT, Zumba, Yoga and Strength Circuits. Classes are scheduled throughout the week with flexible timings."
  },
  3: {
    title: "Nutrition Plans",
    text: "Personalized nutrition plans based on your goals and lifestyle. Includes meal templates, shopping lists and weekly check-ins."
  },
  4: {
    title: "Membership Plans",
    text: "Multiple membership tiers: monthly, quarterly, annual, and family plans. Add-ons include locker rental and personal training discounts."
  }
};

c// ===== Robust Services script (modal open/close + safe reveal) =====
(function () {
  // safe DOM queries
  const modal = document.getElementById("serviceModal");
  const modalContent = modal ? modal.querySelector(".modal-content") : null;
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalList = document.getElementById("modalList"); // optional
  const modalClose = modal ? modal.querySelector(".modal-close") : null;

  // check serviceDetails exists (your object)
  if (typeof serviceDetails === "undefined") {
    console.warn("serviceDetails object not found — modal data will be unavailable.");
  }

  // helper to safely get service data
  function getServiceData(id) {
    if (!id || typeof serviceDetails === "undefined") return null;
    return serviceDetails[id] || null;
  }

  // apply accent (only if modal content exists)
  function applyAccent(color) {
    if (!modalContent) return;
    modalContent.style.borderTop = `6px solid ${color}`;
    modalContent.style.boxShadow = `0 20px 50px ${hexToRgba(color, 0.18)}`;
  }
  function removeAccent() {
    if (!modalContent) return;
    modalContent.style.borderTop = "";
    modalContent.style.boxShadow = "";
  }

  // open modal with given id (safe)
  function openModalForId(id) {
    const data = getServiceData(id);
    if (!modal || !data) return;
    if (modalTitle) modalTitle.textContent = data.title || "";
    if (modalText) modalText.textContent = data.text || "";
    if (modalList && Array.isArray(data.list)) {
      modalList.innerHTML = "";
      data.list.forEach(li => modalList.insertAdjacentHTML("beforeend", "<li>" + li + "</li>"));
    }
    applyAccent(data.color || "#ffb07a");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => modalClose && modalClose.focus(), 120);
  }

  // attach handlers to "Learn more" buttons (safe)
  try {
    document.querySelectorAll(".link-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-service");
        openModalForId(id);
      });
    });
  } catch (err) {
    console.warn("Error attaching link-btn handlers:", err);
  }

  // make the whole card clickable + keyboard accessible
  try {
    document.querySelectorAll(".service-card").forEach(card => {
      const id = card.getAttribute("data-service");
      // click opens modal
      card.addEventListener("click", () => openModalForId(id));
      // keyboard
      card.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openModalForId(id);
        }
      });
      // note: hover effect handled by CSS only
    });
  } catch (err) {
    console.warn("Error attaching service-card handlers:", err);
  }

  // modal close handlers (safe)
  if (modalClose) {
    modalClose.addEventListener("click", () => {
      modal.setAttribute("aria-hidden", "true");
      removeAccent();
    });
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.setAttribute("aria-hidden", "true");
        removeAccent();
      }
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.getAttribute("aria-hidden") === "false") {
      modal.setAttribute("aria-hidden", "true");
      removeAccent();
    }
  });

  // ===== Scroll reveal: robust & runs even if other code errors =====
  (function initReveal() {
    const cards = Array.from(document.querySelectorAll(".service-card"));
    if (!cards.length) return;
    function revealOnScroll() {
      const triggerBottom = window.innerHeight * 0.85;
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < triggerBottom) card.classList.add("revealed");
      });
    }
    // run now and on scroll/load
    try { revealOnScroll(); } catch (e) { /* ignore */ }
    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);
  })();

  // helper convert hex->rgba
  function hexToRgba(hex, alpha = 1) {
    if (!hex) return `rgba(0,0,0,${alpha})`;
    let c = hex.replace("#", "");
    if (c.length === 3) c = c.split("").map(ch => ch + ch).join("");
    const bigint = parseInt(c, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
})();
