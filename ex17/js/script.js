const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const validateFullName = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, message: "✗ Vui lòng nhập họ và tên." };
  }
  if (trimmed.length < 2) {
    return { valid: false, message: "✗ Họ và tên phải có ít nhất 2 ký tự." };
  }
  return { valid: true, message: "✓ Hợp lệ" };
};

const validateEmail = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, message: "✗ Vui lòng nhập địa chỉ email." };
  }
  if (!trimmed.includes("@")) {
    return { valid: false, message: "✗ Email không hợp lệ (thiếu ký tự @)." };
  }
  const domainPart = trimmed.split("@")[1] || "";
  if (!domainPart) {
    return { valid: false, message: "✗ Email không hợp lệ (thiếu tên miền)." };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, message: "✗ Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)." };
  }
  return { valid: true, message: "✓ Hợp lệ" };
};

const validatePassword = (value) => {
  if (!value) {
    return { valid: false, message: "✗ Vui lòng nhập mật khẩu." };
  }
  if (value.length < 6) {
    return { valid: false, message: "✗ Mật khẩu phải có ít nhất 6 ký tự." };
  }
  return { valid: true, message: "✓ Hợp lệ" };
};

const validateConfirmPassword = (value, passwordValue) => {
  if (!value) {
    return { valid: false, message: "✗ Vui lòng xác nhận mật khẩu." };
  }
  if (value !== passwordValue) {
    return { valid: false, message: "✗ Mật khẩu xác nhận không khớp." };
  }
  return { valid: true, message: "✓ Hợp lệ" };
};

const applyFieldState = (inputEl, feedbackEl, result) => {
  inputEl.classList.toggle("is-valid", result.valid);
  inputEl.classList.toggle("is-invalid", !result.valid);
  inputEl.setAttribute("aria-invalid", String(!result.valid));

  feedbackEl.textContent = result.message;
  feedbackEl.classList.toggle("is-valid", result.valid);
  feedbackEl.classList.toggle("is-invalid", !result.valid);
};
