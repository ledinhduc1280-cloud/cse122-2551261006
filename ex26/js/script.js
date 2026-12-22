"use strict";

/**
 * Initialize registration form submission validation and reset handling.
 */
const initClubRegistrationForm = () => {
  const form = document.getElementById("frmClb");
  const resultBox = document.getElementById("ketQua");

  if (!form || !resultBox) {
    return;
  }

  const hoTenInput = document.getElementById("hoTen");
  const maSvInput = document.getElementById("maSv");
  const emailInput = document.getElementById("email");
  const lopSelect = document.getElementById("lop");

  /**
   * Hide and clear the registration result alert box.
   */
  const hideResult = () => {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (hoTenInput) {
      hoTenInput.value = hoTenInput.value.trim();
    }
    if (maSvInput) {
      maSvInput.value = maSvInput.value.trim();
    }
    if (emailInput) {
      emailInput.value = emailInput.value.trim();
    }

    if (!form.checkValidity()) {
      hideResult();
      form.reportValidity();
      return;
    }

    const hoTen = hoTenInput ? hoTenInput.value : "";
    const maSv = maSvInput ? maSvInput.value : "";
    const lop = lopSelect ? lopSelect.value : "";
    const selectedSkill = form.querySelector('input[name="kn"]:checked');
    const kyNang = selectedSkill ? selectedSkill.value : "";

    resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    resultBox.classList.remove("d-none");
  });

  form.addEventListener("reset", () => {
    hideResult();
  });
};

initClubRegistrationForm();
