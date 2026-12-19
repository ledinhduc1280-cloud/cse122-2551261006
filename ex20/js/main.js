const EFFECT_CLASS_PREFIX = "effect-";

const filterBarEl = document.getElementById("filter-bar");
const imageEl = document.getElementById("effect-image");
const statusEl = document.getElementById("effect-status");

if (filterBarEl && imageEl) {
  const buttons = Array.from(filterBarEl.querySelectorAll(".filter-btn"));
  const validEffects = new Set(buttons.map((btn) => btn.dataset.effect).filter(Boolean));

  const applyEffect = (effectName) => {
    if (!validEffects.has(effectName)) {
      return;
    }

    validEffects.forEach((name) => {
      imageEl.classList.toggle(`${EFFECT_CLASS_PREFIX}${name}`, name === effectName);
    });

    buttons.forEach((btn) => {
      const isSelected = btn.dataset.effect === effectName;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (statusEl) {
      const activeButton = buttons.find((btn) => btn.dataset.effect === effectName);
      if (activeButton) {
        statusEl.textContent = `Đang áp dụng hiệu ứng: ${activeButton.textContent}`;
      }
    }
  };

  filterBarEl.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest(".filter-btn");
    if (!clickedBtn || !filterBarEl.contains(clickedBtn)) {
      return;
    }

    const effectName = clickedBtn.dataset.effect || "";
    applyEffect(effectName);
  });
}
