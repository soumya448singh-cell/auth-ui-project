/*
 * validation.js
 * Reusable validation rules shared by the Login, Signup and Forgot Password pages.
 * Each rule returns an empty string when the value is valid,
 * or a user-friendly error message when it is not.
 * NOTE: error messages never contain the password itself.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_PATTERN = /^[A-Za-z][A-Za-z\s'.-]*$/;

const Validators = {
  required(value, label) {
    return value.trim() === "" ? `${label} is required.` : "";
  },

  fullName(value) {
    const v = value.trim();
    if (v === "") return "Full name is required.";
    if (v.length < 2) return "Full name must be at least 2 characters.";
    if (v.length > 50) return "Full name must be 50 characters or fewer.";
    if (!NAME_PATTERN.test(v)) return "Full name can only contain letters, spaces, apostrophes, dots and hyphens.";
    return "";
  },

  email(value) {
    const v = value.trim();
    if (v === "") return "Email address is required.";
    if (!EMAIL_PATTERN.test(v)) return "Enter a valid email address, for example name@example.com.";
    return "";
  },

  // Login only checks that a password was entered (strength rules apply at signup).
  loginPassword(value) {
    return value === "" ? "Password is required." : "";
  },

  newPassword(value) {
    if (value === "") return "Password is required.";
    const problems = [];
    if (value.length < 8) problems.push("at least 8 characters");
    if (!/[A-Z]/.test(value)) problems.push("one uppercase letter");
    if (!/[a-z]/.test(value)) problems.push("one lowercase letter");
    if (!/[0-9]/.test(value)) problems.push("one number");
    if (!/[^A-Za-z0-9]/.test(value)) problems.push("one special character");
    if (/\s/.test(value)) return "Password must not contain spaces.";
    return problems.length ? `Password needs ${problems.join(", ")}.` : "";
  },

  confirmPassword(value, original) {
    if (value === "") return "Please confirm your password.";
    return value !== original ? "Passwords do not match." : "";
  },

  terms(checked) {
    return checked ? "" : "You must accept the terms and conditions.";
  }
};

/* Password strength score 0-4 used by the strength meter on the Signup page. */
function passwordStrength(value) {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] };
}
