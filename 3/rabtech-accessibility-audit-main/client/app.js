// Small accessible interactions for the dashboard demo.
document.querySelectorAll(".menu-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const nav = document.getElementById(button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });
});

const dialog = document.getElementById("quick-dialog");
document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.openDialog);
    if (target) target.showModal();
  });
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => dialog?.close());
});

const form = document.getElementById("user-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.getElementById("form-message");
    if (!form.reportValidity()) {
      message.textContent = "Please correct the highlighted fields and try again.";
      return;
    }
    message.textContent = "Demo only: the form is valid. No data has been sent to a server.";
    form.reset();
  });
}
