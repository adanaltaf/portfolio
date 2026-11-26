document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const scroller = document.getElementById("scroller");
  const scrollFill = document.getElementById("scrollFill");
  const links = document.querySelectorAll(".nav-links a");
  const panels = document.querySelectorAll(".panel");

  navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  links.forEach(l => l.addEventListener("click", () => navLinks.classList.remove("open")));

  function updateProgress() {
    const max = scroller.scrollHeight - scroller.clientHeight;
    const pct = max > 0 ? (scroller.scrollTop / max) * 100 : 0;
    scrollFill.style.height = pct + "%";
  }

  function updateActiveLink() {
    let current = panels[0].id;
    panels.forEach(panel => {
      const rect = panel.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2) current = panel.id;
    });
    links.forEach(l => l.classList.toggle("active", l.dataset.target === current));
  }

  scroller.addEventListener("scroll", () => {
    updateProgress();
    updateActiveLink();
  });

  updateProgress();
  updateActiveLink();
});
