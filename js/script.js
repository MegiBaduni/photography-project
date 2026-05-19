document.addEventListener("DOMContentLoaded", () => {
  
  // 1. DISMISS INITIAL VEIL
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("fade-out");
    }, 500); 
  }

  // 2. HEADER HIDE-ON-SCROLL LOGIC
  const header = document.querySelector('header');
  let lastScrollTop = 0;
  window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
  });

  // 3. MOBILE HAMBURGER MECHANICS
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll("nav a");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      mainNav.classList.toggle("mobile-active");
    });
    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        mainNav.classList.remove("mobile-active");
      });
    });
  }

  // 4. MAGNETIC BUTTON PHYSICS
  document.querySelectorAll('.btn, .submit-btn, .menu-toggle').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = `translate(0, 0)`;
    });
  });

  // 5. CUSTOM INTERACTIVE POINTER
  const pointer = document.getElementById("custom-pointer");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  let currentActiveIndex = -1;
  
  window.addEventListener("mousemove", (e) => {
    pointer.style.left = e.clientX + "px";
    pointer.style.top = e.clientY + "px";
  });

  galleryItems.forEach((item, index) => {
    item.addEventListener("mouseenter", () => {
      document.body.classList.add("hovering-media");
      const type = item.getAttribute("data-type");
      pointer.innerText = (type === "video") ? "PLAY" : "VIEW";
    });
    item.addEventListener("mouseleave", () => {
      document.body.classList.remove("hovering-media");
      pointer.innerText = "";
    });
  });

  // 6. SCROLL REVEAL & HERO PARALLAX
  const sections = document.querySelectorAll(".reveal-section");
  const hero = document.querySelector('.hero');
  const handleScrollMechanics = () => {
    let scrollPos = window.scrollY;
    if (hero && scrollPos < window.innerHeight) {
      hero.style.transform = `scale(${1 + scrollPos * 0.0003})`;
      hero.style.opacity = `${1 - scrollPos / window.innerHeight}`;
    }
    sections.forEach(sec => {
      const secTop = sec.getBoundingClientRect().top;
      if (secTop < window.innerHeight * 0.85) sec.classList.add("active");
    });
  };
  window.addEventListener("scroll", handleScrollMechanics);
  handleScrollMechanics(); 

  // 7. LIGHTBOX MANAGER
  const lightbox = document.getElementById("lightbox");
  const lightboxTarget = document.getElementById("lightbox-target");
  const renderLightboxContent = (index) => {
    if (index < 0 || index >= galleryItems.length) return;
    currentActiveIndex = index;
    const item = galleryItems[index];
    const type = item.getAttribute("data-type");
    const source = item.getAttribute("data-src");
    lightboxTarget.innerHTML = type === "img" 
      ? `<img id="lightbox-media" src="${source}" alt="Portfolio">`
      : `<video id="lightbox-media" autoplay loop playsinline controls><source src="${source}" type="video/mp4"></video>`;
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      document.body.classList.add("lightbox-open");
      renderLightboxContent(index);
      lightbox.classList.add("active");
    });
  });

  const closeLightbox = () => {
    document.body.classList.remove("lightbox-open");
    lightbox.classList.remove("active");
    setTimeout(() => { lightboxTarget.innerHTML = ""; }, 400);
  };
  lightbox.addEventListener("click", closeLightbox);

  // 8. PLANNER LOGIC
  const serviceInput = document.getElementById("service");
  const hoursRange = document.getElementById("hoursRange");
  const hoursDisplay = document.getElementById("hoursDisplay");
  const addDrone = document.getElementById("addDrone");
  const addExpedited = document.getElementById("addExpedited");
  
  const updateLiveManifest = () => {
    hoursDisplay.innerText = `${hoursRange.value} Hours`;
    document.getElementById("manifestService").innerText = serviceInput.value;
    document.getElementById("manifestHours").innerText = `${hoursRange.value} Hours Session`;
    document.getElementById("manifestDrone").innerText = addDrone.checked ? "Included" : "Excluded";
    document.getElementById("manifestSpeed").innerText = addExpedited.checked ? "Express Priority" : "Standard";
    
    let score = parseInt(hoursRange.value) + (addDrone.checked ? 3 : 0) + (addExpedited.checked ? 2 : 0);
    document.getElementById("manifestScaleRating").innerText = score <= 5 ? "Essential Studio Session" : score <= 8 ? "Premium Editorial" : "Signature Collection";
  };

  [serviceInput, hoursRange, addDrone, addExpedited].forEach(el => el.addEventListener("change", updateLiveManifest));

  // 9. EMAILJS DISPATCH
  if (typeof emailjs !== "undefined") emailjs.init({ publicKey: "v0veIHszdkMD9uQDR" });
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = e.target.querySelector(".submit-btn");
      btn.innerText = "Sending...";
      emailjs.send("service_id", "template_id", {
        from_name: document.getElementById("name").value,
        reply_to: document.getElementById("email").value,
        service: serviceInput.value,
        date: document.getElementById("date").value,
        details: `Hours: ${hoursRange.value}, Drone: ${addDrone.checked}`
      }).then(() => {
        btn.innerText = "Request Sent";
        alert("Request Sent Successfully");
      }).catch(() => {
        btn.innerText = "Error - Try Again";
      });
    });
  }
});