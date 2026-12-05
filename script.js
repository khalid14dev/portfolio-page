const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const subject = "Portfolio-Anfrage von " + name;

  const body = message + "\n\nFreundliche Grüsse\n" + name + "\n" + email;

  window.location.href =
    "mailto:jahnghir@gmail.com?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
});
const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.textContent = "☾";
  themeToggle.setAttribute("aria-label", "Dark Mode aktivieren");
} else {
  themeToggle.textContent = "☀";
  themeToggle.setAttribute("aria-label", "Light Mode aktivieren");
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeToggle.textContent = "☾";
    themeToggle.setAttribute("aria-label", "Dark Mode aktivieren");
    localStorage.setItem("theme", "light");
  } else {
    themeToggle.textContent = "☀";
    themeToggle.setAttribute("aria-label", "Light Mode aktivieren");
    localStorage.setItem("theme", "dark");
  }
});
const revealElements = document.querySelectorAll(
  "main section h2, .timeline-item, .skill-card, .project-card, .contact-form",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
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

  revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}
