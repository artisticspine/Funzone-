
  
    // If you prefer not to add to script.js, you can paste this block into the end of services.html.
    // (Remove if you added the JS to your global script.js — duplicate handlers will run twice.)
    (function () {
      // service details used by modal (customize text/prices/features as needed)
      const serviceDetails = {
        1: {
          title: "Personal Training",
          text: "1-on-1 coaching including fitness assessment, tailored weekly plans, progress tracking and monthly review sessions.",
          list: ["Initial assessment", "Weekly workout plan", "Monthly progress review", "Trainer support via chat"]
        },
        2: {
          title: "Group Classes",
          text: "High-energy classes (HIIT, Zumba, Yoga, Strength) scheduled throughout the week for all fitness levels.",
          list: ["Multiple daily timings", "Beginner & advanced classes", "Drop-in or monthly passes"]
        },
        3: {
          title: "Nutrition Plans",
          text: "Personalized nutrition plans with simple recipes, shopping lists and regular check-ins to keep you on track.",
          list: ["Goal-based meal plan", "Grocery list", "Weekly check-ins"]
        },
        4: {
          title: "Membership Plans",
          text: "Flexible membership tiers with family add-ons, locker rentals and trainer discounts.",
          list: ["Monthly / Quarterly / Annual", "Family add-ons", "Locker & towel services"]
        }
      };

      const modal = document.getElementById("serviceModal");
      const modalTitle = document.getElementById("modalTitle");
      const modalText = document.getElementById("modalText");
      const modalList = document.getElementById("modalList");
      const modalClose = document.querySelector(".modal-close");

      // open modal when Learn more clicked or card focused + Enter
      document.querySelectorAll(".link-btn, .service-card").forEach(el => {
        el.addEventListener("click", (e) => {
          const id = e.currentTarget.getAttribute("data-service");
          if (!id) return;
          const data = serviceDetails[id];
          modalTitle.textContent = data.title;
          modalText.textContent = data.text;
          modalList.innerHTML = "";
          if (data.list) data.list.forEach(li => modalList.insertAdjacentHTML("beforeend", "<li>" + li + "</li>"));
          modal.setAttribute("aria-hidden", "false");
          // trap focus (simple)
          setTimeout(()=> modal.querySelector(".modal-close").focus(), 100);
        });

        // keyboard accessibility for cards
        if (el.classList && el.classList.contains("service-card")) {
          el.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              el.click();
            }
          });
        }
      });

      modalClose.addEventListener("click", () => modal.setAttribute("aria-hidden", "true"));
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.setAttribute("aria-hidden", "true"); });
      document.addEventListener("keydown", (e)=> { if (e.key === "Escape") modal.setAttribute("aria-hidden","true"); });

      // simple scroll-reveal
      const cards = document.querySelectorAll(".service-card");
      const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        cards.forEach(card => {
          const rect = card.getBoundingClientRect();
          if (rect.top < triggerBottom) card.classList.add("revealed");
        });
      };
      window.addEventListener("scroll", revealOnScroll);
      window.addEventListener("load", revealOnScroll);
    })();
  