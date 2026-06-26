document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const viewportHeight = window.innerHeight;
    revealElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < viewportHeight - 80) {
        element.classList.add("revealed");
      }
    });
  };

  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll, { passive: true });
});
