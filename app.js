/* =========================================
   SUGARVIEW EXPRESS
   MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.innerHTML = isOpen ? "✕" : "☰";

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    // Close menu when clicking a link

    mainNav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

    // Close menu when clicking outside

    document.addEventListener("click", event => {

      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {

        mainNav.classList.remove("open");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      }

    });

  }


  // =====================================
  // FOOTER CURRENT YEAR
  // =====================================

  const yearElements = document.querySelectorAll("[data-year]");

  yearElements.forEach(element => {

    element.textContent = new Date().getFullYear();

  });


  // =====================================
  // SCROLL REVEAL ANIMATION
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach(element => {

      element.classList.add("visible");

    });

  }


  // =====================================
  // TRACKING SYSTEM
  // =====================================

  const trackingForms = document.querySelectorAll("#trackingForm");

  const FLASH_TRACKING_URL =
    "https://www.flashexpress.com/th/tracking/";

  trackingForms.forEach(form => {

    form.addEventListener("submit", event => {

      event.preventDefault();

      const input = form.querySelector(
        'input[name="trackingNumber"], #trackingNumber'
      );

      if (!input) return;

      const trackingNumber = input.value.trim();

      if (!trackingNumber) {

        showToast("กรุณากรอกหมายเลขพัสดุ");

        input.focus();

        return;

      }

      if (!/^[a-zA-Z0-9-]{5,40}$/.test(trackingNumber)) {

        showToast("กรุณาตรวจสอบหมายเลขพัสดุอีกครั้ง");

        input.focus();

        return;

      }

      const trackingURL =
        FLASH_TRACKING_URL +
        "?se=" +
        encodeURIComponent(trackingNumber);

      window.open(
        trackingURL,
        "_blank",
        "noopener,noreferrer"
      );

    });

  });


  // =====================================
  // TOAST NOTIFICATION
  // =====================================

  window.showToast = function(message) {

    let toast = document.getElementById("toast");

    if (!toast) {

      toast = document.createElement("div");

      toast.id = "toast";

      toast.className = "toast";

      toast.setAttribute("role", "status");

      document.body.appendChild(toast);

    }

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimeout);

    window.toastTimeout = setTimeout(() => {

      toast.classList.remove("show");

    }, 2500);

  };


  // =====================================
  // HEADER SCROLL EFFECT
  // =====================================

  const header = document.querySelector(".header");

  if (header) {

    const updateHeader = () => {

      if (window.scrollY > 30) {

        header.classList.add("scrolled");

      } else {

        header.classList.remove("scrolled");

      }

    };

    window.addEventListener(
      "scroll",
      updateHeader,
      { passive: true }
    );

    updateHeader();

  }


  // =====================================
  // SMOOTH INTERNAL LINKS
  // =====================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });

});