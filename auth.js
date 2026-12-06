/*
 * auth.js
 * Shared form behaviour for all three authentication views:
 *  - shows / clears accessible error messages (aria-invalid + aria-describedby)
 *  - validates on blur and on submit
 *  - password show/hide toggles (type="button", so they never submit the form)
 *  - announces results to screen readers through an aria-live status region
 * There is no real backend: successful submissions only show a confirmation.
 * Passwords are never stored (no localStorage), logged or shown in messages.
 */

(function () {
  "use strict";

  /* ---------- Small reusable helpers ---------- */

  function showError(input, message) {
    const errorEl = document.getElementById(input.id + "-error");
    input.setAttribute("aria-invalid", "true");
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(input) {
    const errorEl = document.getElementById(input.id + "-error");
    input.removeAttribute("aria-invalid");
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    if (errorEl) errorEl.textContent = "";
  }

  function announce(form, message, type) {
    const status = form.querySelector(".form-status");
    if (!status) return;
    status.textContent = message;
    status.className = "form-status " + (type ? "is-" + type : "");
  }

  function validateField(input, rule) {
    const message = rule(input);
    if (message) {
      showError(input, message);
      return false;
    }
    clearError(input);
    return true;
  }

  /* ---------- Password visibility toggles ---------- */

  document.querySelectorAll(".toggle-password").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const input = document.getElementById(btn.getAttribute("aria-controls"));
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-pressed", String(show));
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      btn.querySelector(".toggle-text").textContent = show ? "Hide" : "Show";
    });
  });

  /* ---------- Rules for each form (field id -> rule) ---------- */

  const FORM_RULES = {
    "login-form": {
      "login-email": (el) => Validators.email(el.value),
      "login-password": (el) => Validators.loginPassword(el.value)
    },
    "signup-form": {
      "signup-name": (el) => Validators.fullName(el.value),
      "signup-email": (el) => Validators.email(el.value),
      "signup-password": (el) => Validators.newPassword(el.value),
      "signup-confirm": (el) =>
        Validators.confirmPassword(el.value, document.getElementById("signup-password").value),
      "signup-terms": (el) => Validators.terms(el.checked)
    },
    "forgot-form": {
      "forgot-email": (el) => Validators.email(el.value)
    }
  };

  const SUCCESS_MESSAGES = {
    "login-form": "Login successful (demo). Welcome back!",
    "signup-form": "Account created successfully (demo). You can now log in.",
    "forgot-form": "If an account exists for that email, a password reset link has been sent (demo)."
  };

  /* ---------- Wire up whichever form is on this page ---------- */

  Object.keys(FORM_RULES).forEach(function (formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    const rules = FORM_RULES[formId];

    // Validate a field when the user leaves it, and re-check while they fix it.
    Object.keys(rules).forEach(function (fieldId) {
      const input = document.getElementById(fieldId);
      const eventName = input.type === "checkbox" ? "change" : "blur";
      input.addEventListener(eventName, function (event) {
        // If focus is moving to the submit button, let the submit handler validate.
        // Otherwise an error appearing here shifts the layout and the click can miss the button.
        if (event.relatedTarget && event.relatedTarget.type === "submit") return;
        validateField(input, rules[fieldId]);
      });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validateField(input, rules[fieldId]);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // no backend in this project
      let firstInvalid = null;
      let errorCount = 0;

      Object.keys(rules).forEach(function (fieldId) {
        const input = document.getElementById(fieldId);
        if (!validateField(input, rules[fieldId])) {
          errorCount++;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (firstInvalid) {
        announce(
          form,
          errorCount === 1 ? "There is 1 error in the form. Please fix it and try again."
                           : "There are " + errorCount + " errors in the form. Please fix them and try again.",
          "error"
        );
        firstInvalid.focus();
        return;
      }

      announce(form, SUCCESS_MESSAGES[formId], "success");

      // Clear the form (including passwords) so nothing sensitive stays on screen.
      form.reset();
      form.querySelectorAll("input").forEach(function (el) {
        el.classList.remove("is-valid");
      });
      form.querySelectorAll(".toggle-password").forEach(function (btn) {
        document.getElementById(btn.getAttribute("aria-controls")).type = "password";
        btn.setAttribute("aria-pressed", "false");
        btn.setAttribute("aria-label", "Show password");
        btn.querySelector(".toggle-text").textContent = "Show";
      });
      updateStrength("");
    });
  });

  /* ---------- Password strength meter (Signup only) ---------- */

  const strengthBar = document.getElementById("strength-bar");
  const strengthText = document.getElementById("strength-text");

  function updateStrength(value) {
    if (!strengthBar) return;
    const result = passwordStrength(value);
    strengthBar.value = value ? result.score : 0;
    strengthBar.dataset.score = value ? result.score : 0;
    strengthText.textContent = value ? "Password strength: " + result.label : "";
  }

  const signupPassword = document.getElementById("signup-password");
  if (signupPassword) {
    signupPassword.addEventListener("input", function () {
      updateStrength(signupPassword.value);
    });
  }
})();
