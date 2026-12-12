(function () {
  const deadline = Date.parse("2026-12-30T20:00:00+03:00");
  const sections = document.querySelectorAll("[data-giveaway]");
  let timer;

  function updateGiveaway() {
    clearTimeout(timer);
    const remaining = deadline - Date.now();
    const state = remaining > 0 ? "open" : "closed";
    sections.forEach(function (section) {
      section.hidden = section.dataset.giveaway !== state;
    });
    if (remaining > 0) {
      timer = setTimeout(updateGiveaway, Math.min(remaining, 2147483647));
    }
  }

  updateGiveaway();
  window.addEventListener("pageshow", updateGiveaway);
  document.addEventListener("visibilitychange", updateGiveaway);
})();
