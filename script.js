const section = document.querySelector("#interactive-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        section.classList.add("show");
      }
    });
  },
  { threshold: 0.3 },
);

observer.observe(section);
