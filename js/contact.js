// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
const form = document.querySelector("#contactForm");

// - Show a specific message in the feedback div and add is-invalid.
// Shows an error message under a field
function showError(input, message) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = message;
}

// Removes the error message from a field
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Checks one field and returns true if it is valid
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing) {
    showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Please write at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  let allGood = true;
  form.querySelectorAll("[required]").forEach(field => {
    if (!checkField(field)) allGood = false;
  });

  // - Move focus to the first invalid field.
  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  // - When valid: show "Thanks, <first name>! ..." in #confirmBox using
  //   textContent, remove d-none, and reset the form. No alert().
  const firstName = document.querySelector("#firstName");
  const confirmBox = document.querySelector("#confirmBox");

  confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// - Clear errors as the visitor corrects a field (input event).
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});
