/**
 * Kirti Jaiprakash Tiwari - Real Estate & Property Law Consultant
 * Portfolio Animation & Interaction Controller
 *
 * Theme: Authority • Precision • Trust • Quiet Power
 * Motion Philosophy: Slow confidence, judicial pause, clarity emerging
 */

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroAnimations();
  initScrollAnimations();
  initTimelineAnimation();
  initSmoothScroll();
});

// ===================================
// NAVIGATION
// ===================================

function initNavigation() {
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  // Scroll behavior - add background on scroll
  ScrollTrigger.create({
    start: "top -100",
    end: 99999,
    toggleClass: { targets: nav, className: "scrolled" },
  });

  // Mobile menu toggle
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
  });

  // Close mobile menu on link click
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    });
  });
}

// ===================================
// HERO ANIMATIONS
// ===================================

function initHeroAnimations() {
  const heroTimeline = gsap.timeline({
    defaults: {
      duration: 0.8,
      ease: "power2.out",
    },
  });

  // Staggered hero elements animation
  heroTimeline
    .to(".hero-image", {
      opacity: 1,
      y: 0,
      delay: 0.2,
    })
    .to(
      ".hero-credibility",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.5",
    )
    .to(
      ".hero-title",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.5",
    )
    .to(
      ".hero-role",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.5",
    )
    .to(
      ".hero-subtitle",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.5",
    )
    .to(
      ".hero-location",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.5",
    )
    .to(
      ".hero-cta",
      {
        opacity: 1,
        y: 0,
      },
      "-=0.4",
    )
    .to(
      ".hero-scroll",
      {
        opacity: 1,
        duration: 1,
      },
      "-=0.2",
    );
}

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
  // Fade in elements on scroll
  const fadeElements = document.querySelectorAll(".fade-in");

  fadeElements.forEach((element, index) => {
    ScrollTrigger.create({
      trigger: element,
      start: "top 85%",
      end: "bottom 15%",
      onEnter: () => {
        // Add stagger delay based on sibling index within parent
        const siblings = element.parentElement.querySelectorAll(".fade-in");
        const siblingIndex = Array.from(siblings).indexOf(element);

        gsap.to(element, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          delay: siblingIndex * 0.1,
          ease: "power2.out",
        });
      },
      once: true,
    });
  });

  // Section line animations
  const sectionLines = document.querySelectorAll(".section-line");

  sectionLines.forEach((line) => {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: line,
          start: "top 80%",
          once: true,
        },
      },
    );
  });

  // Practice area line animations
  const practiceLines = document.querySelectorAll(".practice-line");

  practiceLines.forEach((line) => {
    gsap.fromTo(
      line,
      { height: 0 },
      {
        height: "40px",
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: line,
          start: "top 80%",
          once: true,
        },
      },
    );
  });
}

// ===================================
// TIMELINE ANIMATION
// ===================================

function initTimelineAnimation() {
  const timelineLine = document.getElementById("timelineLine");
  const timelineSection = document.querySelector(".timeline");

  if (!timelineLine || !timelineSection) return;

  // Calculate total height of timeline content
  const timelineItems = document.querySelectorAll(".timeline-item");
  const lastItem = timelineItems[timelineItems.length - 1];
  const totalHeight = lastItem.offsetTop + lastItem.offsetHeight;

  // Animate timeline line drawing
  gsap.to(timelineLine, {
    height: totalHeight,
    ease: "none",
    scrollTrigger: {
      trigger: timelineSection,
      start: "top 60%",
      end: "bottom 60%",
      scrub: 1,
    },
  });

  // Animate timeline markers
  const timelineMarkers = document.querySelectorAll(".timeline-marker");

  timelineMarkers.forEach((marker, index) => {
    gsap.fromTo(
      marker,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: marker,
          start: "top 75%",
          once: true,
        },
      },
    );
  });
}

// ===================================
// SMOOTH SCROLL
// ===================================

function initSmoothScroll() {
  // Handle anchor link clicks for smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        const navHeight = document.getElementById("nav").offsetHeight;
        const targetPosition =
          target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Lazy load images if any are added later
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// ===================================
// RESIZE HANDLER
// ===================================

// Debounced resize handler for responsive adjustments
let resizeTimeout;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});

// ===================================
// REDUCED MOTION SUPPORT
// ===================================

// Respect user's motion preferences
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.globalTimeline.timeScale(0);

  // Immediately show all fade-in elements
  document.querySelectorAll(".fade-in").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
    el.style.filter = "none";
  });

  // Show hero elements
  document
    .querySelectorAll(
      ".hero-credibility, .hero-title, .hero-role, .hero-subtitle, .hero-location, .hero-cta, .hero-scroll, .hero-image",
    )
    .forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
}

// ===================================
// CONSOLE BRANDING
// ===================================

console.log(
  "%c Kirti J. Tiwari %c Real Estate & Property Law Consultant ",
  "background: #0F1216; color: #C2A35A; padding: 10px 20px; font-family: Georgia, serif; font-size: 14px;",
  "background: #C2A35A; color: #0F1216; padding: 10px 20px; font-family: sans-serif; font-size: 12px;",
);
