// =========================================
// PORTFOLIO INTERACTIONS
// =========================================

// Update footer year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Add a background style to the navbar after scrolling.
const navbar = document.querySelector(".custom-nav");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// Close the mobile navigation after clicking a menu link.
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector("#mainNav");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Filter project cards by category.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    projectItems.forEach((project) => {
      const category = project.dataset.category;
      const shouldShow = filter === "all" || category === filter;
      project.classList.toggle("hide", !shouldShow);
    });
  });
});

// Demo contact form: opens the visitor's email application.
// Change the recipient below to your real email address.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const portfolioEmail = "your.email@example.com";

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  const emailSubject = encodeURIComponent(`Portfolio enquiry: ${subject}`);
  const emailBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  if (portfolioEmail === "your.email@example.com") {
    formMessage.textContent = "Please replace your.email@example.com in script.js with your own email address before using this form.";
    formMessage.style.color = "#ffc078";
    return;
  }

  window.location.href = `mailto:${portfolioEmail}?subject=${emailSubject}&body=${emailBody}`;
  formMessage.textContent = "Your email app should open with your message ready to send.";
  formMessage.style.color = "#9de5bd";
});
