document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Thank you! Our team will contact you soon.");
      contactForm.reset();
    });
  }

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = Array.from(document.querySelectorAll("section[id]"));

  if (navLinks.length && sections.length) {
    const setActiveLink = () => {
      let currentId = "home";
      sections.forEach((section) => {
        const top = window.scrollY + 120;
        if (section.offsetTop <= top) {
          currentId = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });
    };

    setActiveLink();
    window.addEventListener("scroll", setActiveLink);
  }

  document.querySelectorAll(".faq-question").forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const isOpen = answer.style.display === "block";

      document.querySelectorAll(".faq-answer").forEach((item) => {
        item.style.display = "none";
      });

      if (!isOpen) {
        answer.style.display = "block";
      }
    });
  });
});
