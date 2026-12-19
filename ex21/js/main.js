const TOPIC_LIST = [
  {
    id: "html",
    heading: "Bài tập HTML cơ bản",
    highlights: "• Đảo chuỗi   • Phân tích chuỗi   • Tìm và thay thế",
    intro: "Thiết kế trang web có nội dung như sau:",
    org: "Trung Tâm Tin học – ĐH KHTN",
    welcome: "Chào mừng các bạn đến với ngôn ngữ HTML"
  },
  {
    id: "javascript",
    heading: "Bài tập Ngôn ngữ JavaScript",
    highlights: "• Biến & Kiểu dữ liệu   • Hàm mũi tên   • Xử lý sự kiện DOM",
    intro: "Thực hành tương tác phía trình duyệt:",
    org: "Khoa Công nghệ thông tin – ĐH Thủy Lợi",
    welcome: "Xây dựng ứng dụng web tương tác với JavaScript ES6+"
  },
  {
    id: "js-objects",
    heading: "Các đối tượng trong JavaScript",
    highlights: "• Date & Intl   • Array map/filter/reduce   • LocalStorage",
    intro: "Áp dụng các đối tượng chuẩn trong JavaScript:",
    org: "Môn Phát triển ứng dụng Web cơ bản (CSE122)",
    welcome: "Quản lý dữ liệu mảng đối tượng và thời gian thực"
  },
  {
    id: "css-layout",
    heading: "CSS và bố cục hiện đại",
    highlights: "• CSS Grid Areas   • Flexbox   • Responsive @media",
    intro: "Xây dựng bố cục cổng thông tin hiện đại thay thế frameset:",
    org: "Chuẩn HTML5 & CSS3 tách biệt",
    welcome: "Thiết kế giao diện thích ứng mọi kích thước màn hình"
  }
];

const TOPICS_BY_ID = TOPIC_LIST.reduce((acc, item) => ({ ...acc, [item.id]: item }), {});

const menuEl = document.getElementById("portal-menu");
const headingEl = document.getElementById("topic-heading");
const highlightsEl = document.getElementById("topic-highlights");
const introEl = document.getElementById("topic-intro");
const orgEl = document.getElementById("preview-org");
const welcomeEl = document.getElementById("preview-welcome");

if (menuEl && headingEl && highlightsEl && introEl && orgEl && welcomeEl) {
  const menuLinks = Array.from(menuEl.querySelectorAll(".menu-link"));

  menuEl.addEventListener("click", (event) => {
    const linkEl = event.target.closest(".menu-link");
    if (!linkEl) {
      return;
    }

    event.preventDefault();
    const topicId = linkEl.dataset.topic || "";
    const topic = TOPICS_BY_ID[topicId];
    if (!topic) {
      return;
    }

    headingEl.textContent = topic.heading;
    highlightsEl.textContent = topic.highlights;
    introEl.textContent = topic.intro;
    orgEl.textContent = topic.org;
    welcomeEl.textContent = topic.welcome;

    menuLinks.forEach((item) => {
      const isActive = item === linkEl;
      item.classList.toggle("is-active", isActive);
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  });
}
