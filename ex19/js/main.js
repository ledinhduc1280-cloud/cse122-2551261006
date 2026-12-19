const PLACE_FACTS = {
  "phan-thiet":
    "Phan Thiết là thành phố biển thuộc tỉnh Bình Thuận, nổi tiếng với khí hậu nắng ấm quanh năm và nhiều đồi cát ven biển.",
  "hon-rom":
    "Hòn Rơm là bãi biển nằm cạnh Mũi Né, nổi bật với làn nước trong xanh, sóng êm và hàng dừa trải dài."
};

document.addEventListener("DOMContentLoaded", () => {
  const noteEl = document.getElementById("place-note");
  const keywordButtons = Array.from(document.querySelectorAll(".place-keyword"));

  if (!noteEl || keywordButtons.length === 0) {
    return;
  }

  let activePlace = "";

  keywordButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const placeKey = btn.dataset.place || "";
      const fact = PLACE_FACTS[placeKey];
      if (!fact) {
        return;
      }

      if (activePlace === placeKey && !noteEl.hidden) {
        noteEl.hidden = true;
        activePlace = "";
        return;
      }

      activePlace = placeKey;
      noteEl.textContent = fact;
      noteEl.hidden = false;
    });
  });
});
