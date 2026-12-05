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
