const PLACE_ENTRIES = [
  [
    "phan-thiet",
    "Phan Thiết là thành phố biển thuộc tỉnh Bình Thuận, nổi tiếng với khí hậu nắng ấm quanh năm và nhiều đồi cát ven biển."
  ],
  [
    "hon-rom",
    "Hòn Rơm là bãi biển nằm cạnh Mũi Né, nổi bật với làn nước trong xanh, sóng êm và hàng dừa trải dài."
  ]
];

const PLACE_FACTS = PLACE_ENTRIES.reduce((acc, [key, text]) => ({ ...acc, [key]: text }), {});

const contentEl = document.getElementById("place-content");
const noteEl = document.getElementById("place-note");

if (contentEl && noteEl) {
  let activePlace = "";

  contentEl.addEventListener("click", (event) => {
    const keywordEl = event.target.closest(".place-keyword");
    if (!keywordEl) {
      return;
    }

    const placeKey = keywordEl.dataset.place || "";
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
}
