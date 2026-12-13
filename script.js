// ========================================
// 1. KONTAKTFORMULAR
// ========================================

const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

function validateContactForm() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  nameInput.setCustomValidity(
    name.length < 2 ? "Bitte gib deinen Namen ein (mindestens 2 Zeichen)." : "",
  );

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  emailInput.setCustomValidity(
    emailPattern.test(email)
      ? ""
      : "Bitte gib eine gültige E-Mail-Adresse ein, z. B. max@beispiel.ch.",
  );

  messageInput.setCustomValidity(
    message.length < 10
      ? "Bitte schreib eine Nachricht mit mindestens 10 Zeichen."
      : "",
  );

  return { name, email, message };
}

const fields = [
  { input: nameInput, error: document.getElementById("name-error") },
  { input: emailInput, error: document.getElementById("email-error") },
  { input: messageInput, error: document.getElementById("message-error") },
];

function showFieldErrors() {
  let firstInvalid = null;

  fields.forEach(function (field) {
    const message = field.input.validationMessage;

    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(message !== ""));

    if (message && !firstInvalid) {
      firstInvalid = field.input;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
  }

  return firstInvalid === null;
}

fields.forEach(function (field) {
  field.input.addEventListener("input", function () {
    field.input.setCustomValidity("");
    field.error.textContent = "";
    field.input.removeAttribute("aria-invalid");
  });
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = validateContactForm();

  if (!showFieldErrors()) {
    return;
  }

  const subject = "Portfolio-Anfrage von " + data.name;

  const body =
    data.message + "\n\nFreundliche Grüsse\n" + data.name + "\n" + data.email;

  window.location.href =
    "mailto:jahnghir@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});

// ========================================
// 2. LIGHT UND DARK MODE
// ========================================

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(light) {
  document.body.classList.toggle("light-mode", light);

  themeToggle.textContent = light ? "☾" : "☀";

  themeToggle.setAttribute(
    "aria-label",
    light ? "Dark Mode aktivieren" : "Light Mode aktivieren",
  );
}

try {
  applyTheme(localStorage.getItem("theme") === "light");
} catch (error) {
  applyTheme(false);
}

themeToggle.addEventListener("click", function (event) {
  const light = !document.body.classList.contains("light-mode");

  applyTheme(light);

  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch (error) {
    // Moduswechsel funktioniert auch ohne Browserspeicher.
  }

  if (event.detail > 0) {
    themeToggle.blur();
  }
});

// ========================================
// 3. SCROLL-REVEAL-ANIMATIONEN
// ========================================

let revealObserver = null;

if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    },
  );
}

function addReveal(elements) {
  if (!revealObserver) {
    return;
  }

  elements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

addReveal(
  document.querySelectorAll(
    "main section h2, .skill-card, .project-card, .contact-form",
  ),
);

// ========================================
// 4. DYNAMISCHE NAVIGATION
// ========================================

const navbar = document.querySelector(".navbar");

let lastScrollPosition = window.scrollY;

window.addEventListener(
  "scroll",
  function () {
    const currentScrollPosition = Math.max(0, window.scrollY);

    if (
      currentScrollPosition <= 100 ||
      navbar.classList.contains("menu-open")
    ) {
      navbar.classList.remove("nav-hidden");
      lastScrollPosition = currentScrollPosition;
      return;
    }

    if (Math.abs(currentScrollPosition - lastScrollPosition) < 8) {
      return;
    }

    navbar.classList.toggle(
      "nav-hidden",
      currentScrollPosition > lastScrollPosition,
    );

    lastScrollPosition = currentScrollPosition;
  },
  { passive: true },
);

// ========================================
// 5. SCROLLSPY
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
  let currentSection = "";

  sections.forEach(function (section) {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= 150) {
      currentSection = section.id;
    }
  });

  if (
    window.scrollY > 100 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2 &&
    sections.length
  ) {
    currentSection = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    const isActive = link.getAttribute("href") === "#" + currentSection;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateActiveLink, {
  passive: true,
});

window.addEventListener("resize", updateActiveLink);

updateActiveLink();

// ========================================
// 6. HAMBURGER-MENÜ FÜR SMARTPHONES
// ========================================

const menuToggle = document.getElementById("menu-toggle");

const mobileLayout = window.matchMedia("(max-width: 768px)");

function setMenu(open) {
  navbar.classList.toggle("menu-open", open);

  menuToggle.setAttribute("aria-expanded", String(open));

  menuToggle.setAttribute(
    "aria-label",
    open ? "Menü schliessen" : "Menü öffnen",
  );

  menuToggle.textContent = open ? "×" : "☰";

  if (open) {
    navbar.classList.remove("nav-hidden");
  }
}

menuToggle.addEventListener("click", function (event) {
  setMenu(!navbar.classList.contains("menu-open"));

  if (event.detail > 0) {
    menuToggle.blur();
  }
});

navbar.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function (event) {
    const wasOpen = navbar.classList.contains("menu-open");

    setMenu(false);

    if (event.detail > 0) {
      link.blur();
    } else if (wasOpen) {
      menuToggle.focus();
    }
  });
});

document.addEventListener("click", function (event) {
  if (
    navbar.classList.contains("menu-open") &&
    !navbar.contains(event.target)
  ) {
    setMenu(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navbar.classList.contains("menu-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

mobileLayout.addEventListener("change", function () {
  setMenu(false);
});

// ========================================
// 7. WERDEGANG AUS DATA.JSON LADEN
// ========================================

const timelineContainer = document.getElementById("timeline");

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text) {
    element.textContent = text;
  }

  return element;
}

function createTimelineItem(entry) {
  const item = createElement("article", "timeline-item");

  item.append(
    createElement("span", "timeline-date", entry.date),
    createElement("h3", "", entry.title),
  );

  entry.lines.forEach(function (line) {
    item.append(createElement("p", "", line));
  });

  if (entry.details) {
    const details = document.createElement("details");
    const list = document.createElement("ul");

    details.append(createElement("summary", "", entry.details.summary));

    entry.details.items.forEach(function (text) {
      list.append(createElement("li", "", text));
    });

    details.append(list);
    item.append(details);
  }

  return item;
}

async function loadTimeline() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("HTTP-Status " + response.status);
    }

    const data = await response.json();
    const items = data.timeline.map(createTimelineItem);

    timelineContainer.replaceChildren(...items);
    addReveal(items);
    renderCareerChart(data.timeline);
  } catch (error) {
    console.error("Werdegang konnte nicht geladen werden:", error);

    const message = createElement(
      "p",
      "timeline-status error",
      "Der Werdegang konnte nicht geladen werden. Bitte lade die Seite neu.",
    );

    timelineContainer.replaceChildren(message);
    document.querySelector(".career-chart").remove();
  }
}

// ========================================
// 8. DIAGRAMM MIT CHART.JS
// ========================================

let careerChart = null;

function monthsBetween(start, end) {
  const today = new Date();
  const [startYear, startMonth] = start.split("-").map(Number);
  const [endYear, endMonth] = end
    ? end.split("-").map(Number)
    : [today.getFullYear(), today.getMonth() + 1];

  return (endYear - startYear) * 12 + (endMonth - startMonth) + 1;
}

function calculateYearsPerCategory(timeline) {
  const monthsPerCategory = {};

  timeline.forEach(function (entry) {
    const months = monthsBetween(entry.start, entry.end);

    monthsPerCategory[entry.category] =
      (monthsPerCategory[entry.category] || 0) + months;
  });

  return Object.entries(monthsPerCategory).map(function ([category, months]) {
    return {
      category: category,
      years: Math.round((months / 12) * 10) / 10,
    };
  });
}

function getChartColors() {
  const styles = getComputedStyle(document.body);

  return {
    text: styles.getPropertyValue("--text-color").trim(),
    muted: styles.getPropertyValue("--muted-color").trim(),
    border: styles.getPropertyValue("--border-color").trim(),
    accent: styles.getPropertyValue("--accent-color").trim(),
  };
}

function renderCareerChart(timeline) {
  const canvas = document.getElementById("career-chart");

  if (typeof Chart === "undefined") {
    canvas.parentElement.replaceChildren(
      createElement(
        "p",
        "timeline-status error",
        "Das Diagramm konnte nicht geladen werden.",
      ),
    );
    return;
  }

  const stats = calculateYearsPerCategory(timeline);
  const colors = getChartColors();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  canvas.setAttribute(
    "aria-label",
    "Balkendiagramm Jahre pro Bereich: " +
      stats
        .map(function (item) {
          return item.category + " " + item.years + " Jahre";
        })
        .join(", "),
  );

  careerChart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: stats.map(function (item) {
        return item.category;
      }),
      datasets: [
        {
          label: "Jahre",
          data: stats.map(function (item) {
            return item.years;
          }),
          backgroundColor: colors.accent,
          borderRadius: 8,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      animation: reduceMotion ? false : { duration: 800 },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.x + " Jahre";
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          ticks: { color: colors.muted },
          grid: { color: colors.border },
          title: { display: true, text: "Jahre", color: colors.muted },
        },
        y: {
          ticks: { color: colors.text },
          grid: { display: false },
        },
      },
    },
  });
}

function updateChartColors() {
  if (!careerChart) {
    return;
  }

  const colors = getChartColors();
  const scales = careerChart.options.scales;

  careerChart.data.datasets[0].backgroundColor = colors.accent;
  scales.x.ticks.color = colors.muted;
  scales.x.grid.color = colors.border;
  scales.x.title.color = colors.muted;
  scales.y.ticks.color = colors.text;

  careerChart.update();
}

themeToggle.addEventListener("click", updateChartColors);

loadTimeline();
