/* Shared configuration, persistent navigation sidebar, and feedback footer.
 * Edit SITE_CONFIG below to update the site title, contact email, or sidebar
 * links across every page at once.
 */

const SITE_CONFIG = {
  siteTitle: "The Trapezoid",
  siteSubtitle: "Neighborhood Traffic Advisory Council",
  feedbackEmail: "comments@trapezoidtraffic.com",
  sections: [
    {
      title: "",
      pages: [
        { title: "Announcements", href: "announcements.html", bold: true },
        { title: "Schedule", href: "schedule.html" }
      ]
    },
    {
      title: "",
      pages: [
        { title: "What is The Trapezoid?", href: "what-is-the-trapezoid.html" }
      ]
    },
    {
      title: "Traffic Problems",
      pages: [
        { title: "Traffic Problems", href: "traffic-problems.html" },
        { title: "Claremont Ave. Safety", href: "claremont-ave-safety.html" },
        { title: "Hillegass Cut-Through Traffic", href: "hillegass-cut-through-traffic.html" },
        { title: "Colby Traffic Speed & Volume", href: "colby-traffic-speed-and-volume.html" },
        { title: "Martin St. Cut-Through Traffic", href: "martin-st-cut-through-traffic.html" },
        { title: "Suggest Other Issues", href: "suggest-other-issues.html" }
      ]
    },
    {
      title: "Proposals",
      pages: [
        { title: "Proposals History", href: "proposals-history.html" },
        { title: 'Claremont Ave. "Road Diet"', href: "claremont-ave-road-diet.html" },
        { title: "Hardening Left Turns From Border Avenues", href: "hardening-left-turns-from-border-avenues.html" },
        { title: "Left Turn From Claremont Only at Forest/Colby", href: "left-turn-from-claremont-only-at-forest-colby.html" },
        { title: "Slow Streets in the Wormhole", href: "slow-streets-in-the-wormhole.html" },
        { title: "Closing Martin & Claremont", href: "closing-martin-and-claremont.html" },
        { title: "Closing Hillegass & Claremont", href: "closing-hillegass-and-claremont.html" },
        { title: "Alcatraz Issues / Proposals?", href: "alcatraz-issues-proposals.html" },
        { title: "Telegraph Issues / Proposals?", href: "telegraph-issues-proposals.html" },
        { title: "Diverters at 62nd & Hillegass", href: "diverters-on-62nd-and-hillegass.html" },
        { title: "Your Proposals", href: "your-proposals.html" }
      ]
    },
    {
      title: "Traffic Calming Toolbox",
      pages: [
        { title: "Diverters", href: "diverters.html" },
        { title: "Hardening Left Turns", href: "hardening-left-turns.html" },
        { title: "Bulb-Outs", href: "bulb-outs.html" },
        { title: "Slow Streets", href: "slow-streets.html" },
        { title: "Speed Bumps", href: "speed-bumps.html" },
        { title: "Temporary / Pilot Measures", href: "temporary-pilot-measures.html" },
        { title: "More Traffic Lights", href: "more-traffic-lights.html" },
        { title: "Your Suggestions", href: "your-suggestions.html" }
      ]
    },
    {
      title: "",
      pages: [
        { title: "Further Resources", href: "further-resources.html" }
      ]
    }
  ]
};

(function initSiteChrome() {
  const currentFile =
    (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let currentSectionTitle = "";
  let currentPageTitle = currentFile === "index.html" ? "Home" : "";

  SITE_CONFIG.sections.forEach(function (section) {
    section.pages.forEach(function (page) {
      if (page.href.toLowerCase() === currentFile) {
        currentSectionTitle = section.title;
        currentPageTitle = page.title;
      }
    });
  });

  const brandLogoHtml =
    '<img class="brand-logo" src="images/trapezoid-logo.svg" alt="" aria-hidden="true">';

  // 1. Mobile Header & Backdrop
  const mobileHeader = document.createElement("header");
  mobileHeader.className = "mobile-header";
  mobileHeader.innerHTML =
    '<a class="mobile-brand" href="index.html">' +
    brandLogoHtml +
    "<span>" +
    escapeHtml(SITE_CONFIG.siteTitle) +
    " — Traffic Council</span></a>" +
    '<button type="button" class="menu-toggle" id="menu-toggle" aria-controls="site-sidebar" aria-expanded="false">' +
    "&#9776; Topics</button>";

  const backdrop = document.createElement("div");
  backdrop.className = "sidebar-backdrop";
  backdrop.id = "sidebar-backdrop";

  document.body.insertBefore(backdrop, document.body.firstChild);
  document.body.insertBefore(mobileHeader, document.body.firstChild);

  // 2. Persistent Sidebar Navigation
  const sidebarEl = document.getElementById("site-sidebar");
  if (sidebarEl) {
    const sectionsHtml = SITE_CONFIG.sections.map(function (section) {
      const itemsHtml = section.pages
        .map(function (page) {
          const isActive = page.href.toLowerCase() === currentFile;
          const linkClass = page.bold ? "nav-link nav-link-bold" : "nav-link";
          return (
            '<li><a class="' +
            linkClass +
            '" href="' +
            escapeHtml(page.href) +
            '"' +
            (isActive ? ' aria-current="page"' : "") +
            ">" +
            escapeHtml(page.title) +
            "</a></li>"
          );
        })
        .join("");

      const headingHtml = section.title
        ? '<h2 class="nav-section-title">' + escapeHtml(section.title) + "</h2>"
        : "";

      return (
        '<section class="nav-section">' +
        headingHtml +
        '<ul class="nav-list">' +
        itemsHtml +
        "</ul>" +
        "</section>"
      );
    }).join("");

    sidebarEl.innerHTML =
      '<div class="sidebar-header">' +
      '<a class="sidebar-brand" href="index.html">' +
      '<span class="sidebar-brand-title">' +
      "<span>" +
      escapeHtml(SITE_CONFIG.siteTitle) +
      "</span>" +
      brandLogoHtml +
      "</span>" +
      '<span class="sidebar-brand-subtitle">' +
      escapeHtml(SITE_CONFIG.siteSubtitle) +
      "</span>" +
      "</a>" +
      '<button type="button" class="sidebar-close" id="sidebar-close" aria-label="Close topic menu">&times;</button>' +
      "</div>" +
      '<nav aria-label="Topic index">' +
      sectionsHtml +
      "</nav>";
  }

  // 3. Optional Section Label above H1
  const sectionLabelEl = document.getElementById("page-section-label");
  if (sectionLabelEl) {
    if (currentSectionTitle) {
      sectionLabelEl.textContent = currentSectionTitle;
    } else {
      sectionLabelEl.style.display = "none";
    }
  }

  // 4. Consistent Feedback & Ideas Footer on Every Page
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const subject = encodeURIComponent(
      "Trapezoid Traffic Feedback: " + (currentPageTitle || "General")
    );
    const mailtoHref =
      "mailto:" + SITE_CONFIG.feedbackEmail + "?subject=" + subject;

    footerEl.innerHTML =
      '<div class="feedback-box">' +
      '<span class="feedback-arrow" aria-hidden="true">&#8594;</span>' +
      "<p>" +
      "Share your feedback and ideas with " +
      '<a class="feedback-email" href="' +
      mailtoHref +
      '">' +
      escapeHtml(SITE_CONFIG.feedbackEmail) +
      "</a>." +
      "</p>" +
      "</div>";
  }

  // 6. Mobile Drawer Interaction
  const menuToggle = document.getElementById("menu-toggle");
  const sidebarClose = document.getElementById("sidebar-close");

  function setMenuOpen(open) {
    if (!sidebarEl) return;
    sidebarEl.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenuOpen(!sidebarEl.classList.contains("is-open"));
    });
  }
  if (sidebarClose) {
    sidebarClose.addEventListener("click", function () {
      setMenuOpen(false);
    });
  }
  backdrop.addEventListener("click", function () {
    setMenuOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
})();
