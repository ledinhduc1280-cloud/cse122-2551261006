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

document.addEventListener("DOMContentLoaded", () => {
  const formEl = document.getElementById("register-form");
  const fullNameEl = document.getElementById("full-name");
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");
  const confirmPasswordEl = document.getElementById("confirm-password");
  const statusEl = document.getElementById("form-status");

  if (!formEl || !fullNameEl || !emailEl || !passwordEl || !confirmPasswordEl || !statusEl) {
    return;
  }

  const fields = [
    {
      input: fullNameEl,
      feedback: document.getElementById("full-name-feedback"),
      validate: (val) => validateFullName(val)
    },
    {
      input: emailEl,
      feedback: document.getElementById("email-feedback"),
      validate: (val) => validateEmail(val)
    },
    {
      input: passwordEl,
      feedback: document.getElementById("password-feedback"),
      validate: (val) => validatePassword(val)
    },
    {
      input: confirmPasswordEl,
      feedback: document.getElementById("confirm-password-feedback"),
      validate: (val) => validateConfirmPassword(val, passwordEl.value)
    }
  ].filter((field) => field.feedback !== null);

  const validateSingleField = (field) => {
    const result = field.validate(field.input.value);
    applyFieldState(field.input, field.feedback, result);
    return result.valid;
  };

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      validateSingleField(field);
      if (field.input === passwordEl && confirmPasswordEl.value.length > 0) {
        const confirmField = fields.find((item) => item.input === confirmPasswordEl);
        if (confirmField) {
          validateSingleField(confirmField);
        }
      }
      statusEl.hidden = true;
    });
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const outcomes = fields.map((field) => ({
      field,
      valid: validateSingleField(field)
    }));

    const firstInvalid = outcomes.find((item) => !item.valid);
    statusEl.hidden = false;

    if (firstInvalid) {
      statusEl.textContent = "✗ Vui lòng kiểm tra lại các trường thông tin chưa hợp lệ.";
      statusEl.className = "form-status is-invalid";
      firstInvalid.field.input.focus();
      return;
    }

    statusEl.textContent = "✓ Đăng ký tài khoản thành công!";
    statusEl.className = "form-status is-valid";
  });
});
