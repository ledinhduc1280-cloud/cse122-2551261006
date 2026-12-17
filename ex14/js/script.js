const WONDERS = [
  {
    id: 1,
    name: "Vịnh Hạ Long",
    description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long với các đảo đá vôi trên mặt biển xanh"
  },
  {
    id: 2,
    name: "Hang Sơn Đoòng",
    description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Khung cảnh bên trong Hang Sơn Đoòng hùng vĩ"
  },
  {
    id: 3,
    name: "Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc nhiều tầng nước đổ xuống hồ xanh"
  },
  {
    id: 4,
    name: "Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Đỉnh núi Fansipan vươn lên giữa biển mây"
  },
  {
    id: 5,
    name: "Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Chợ nổi tấp nập trên sông ở Đồng bằng sông Cửu Long"
  },
  {
    id: 6,
    name: "Động Phong Nha",
    description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Khối nhũ đá tự nhiên bên trong Động Phong Nha"
  }
];

function createWonderCard(wonder) {
  const card = document.createElement("article");
  card.className = "wonder-card";

  const img = document.createElement("img");
  img.src = wonder.image;
  img.alt = wonder.alt;
  img.width = 300;
  img.height = 150;

  const body = document.createElement("div");
  body.className = "wonder-body";

  const title = document.createElement("h2");
  title.textContent = wonder.id + ". " + wonder.name;

  const desc = document.createElement("p");
  desc.textContent = wonder.description;

  body.appendChild(title);
  body.appendChild(desc);
  card.appendChild(img);
  card.appendChild(body);
  return card;
}

function renderWonders() {
  const gridEl = document.getElementById("wonder-grid");
  if (!gridEl) {
    return;
  }

  const fragment = document.createDocumentFragment();
  WONDERS.forEach(function (wonder) {
    fragment.appendChild(createWonderCard(wonder));
  });
  gridEl.appendChild(fragment);
}

document.addEventListener("DOMContentLoaded", renderWonders);
