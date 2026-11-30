/* =========================================================
   SMIU Events Portal - Form Validation & Interactive Forms
   Handles: Registration page, Event registration modal,
            Society join modal, Contact page form.
   ========================================================= */

function attachBootstrapValidation(formId, successMessageId, onSuccess) {
  const form = document.getElementById(formId);
  if (!form) return;

  const successBox = successMessageId ? document.getElementById(successMessageId) : null;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      if (successBox) successBox.classList.add("d-none");
      return;
    }

    form.classList.add("was-validated");

    if (successBox) {
      successBox.classList.remove("d-none");
      successBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (typeof onSuccess === "function") onSuccess(form);

    form.reset();
    form.classList.remove("was-validated");
  });
}

/* ---------- Registration page (register.html) ---------- */
function initRegisterForm() {
  attachBootstrapValidation("registrationForm", "registrationSuccess");
}

/* ---------- Event details modal registration form ---------- */
function initEventModalForm() {
  attachBootstrapValidation("eventRegisterForm", "eventRegisterSuccess", () => {
    const modalEl = document.getElementById("registerModal");
    const modal = bootstrap.Modal.getInstance(modalEl);
    setTimeout(() => {
      if (modal) modal.hide();
    }, 1500);
  });
}

/* ---------- Societies page: Join Society modal ---------- */
function initSocietyJoinModal() {
  const modalEl = document.getElementById("joinSocietyModal");
  if (!modalEl) return;

  modalEl.addEventListener("show.bs.modal", (event) => {
    const button = event.relatedTarget;
    const societyName = button.getAttribute("data-society-name");
    document.getElementById("selectedSocietyName").value = societyName;
    document.getElementById("selectedSocietyLabel").textContent = societyName;
  });

  attachBootstrapValidation("joinSocietyForm", "joinSocietySuccess", () => {
    const modal = bootstrap.Modal.getInstance(modalEl);
    setTimeout(() => {
      if (modal) modal.hide();
    }, 1500);
  });
}

/* ---------- Contact page form ---------- */
function initContactForm() {
  attachBootstrapValidation("contactForm", "contactSuccess");
}

document.addEventListener("DOMContentLoaded", () => {
  initRegisterForm();
  initEventModalForm();
  initSocietyJoinModal();
  initContactForm();
});
