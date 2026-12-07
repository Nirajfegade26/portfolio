
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Update current year
document.getElementById("year").textContent = new Date().getFullYear();

// Reveal content on scroll
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => {
  revealObserver.observe(item);
});

// Highlight active navigation section
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));

// EmailJS configuration
emailjs.init({
  publicKey: "Ly3rfRG32yHy6TlKn"
});

// Contact form
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  formNote.className = "form-note";

  if (!contactForm.reportValidity()) {
    formNote.textContent = "Please complete all fields with valid details.";
    formNote.classList.add("error");
    return;
  }

  formNote.textContent = "Sending message...";

  emailjs.sendForm(
    "service_jph7p38",
    "template_j31nerq",
    contactForm
  )
  .then(() => {
    formNote.textContent = "Message sent successfully! Thank you for contacting me.";
    formNote.classList.add("success");
    contactForm.reset();
  })
  .catch(error => {
    formNote.textContent = "Message could not be sent. Please try again.";
    formNote.classList.add("error");
    console.log("EmailJS Error:", error);
  });
});
