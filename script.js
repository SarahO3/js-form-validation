function validateField(inputElement) {
  const id = inputElement.id;
  const rule = formRules[id];
  const errorSpan = document.getElementById(`${id}-error`);
  
  if (!rule) return true;

  let isValid = true;
  let message = "";

  if (!inputElement.checkValidity()) {
    isValid = false;
    message = rule.getErrorMessage(inputElement);
  } else if (rule.regex && !rule.regex.test(inputElement.value)) {
    isValid = false;
    message = rule.getErrorMessage(inputElement);
  } else {
    message = rule.getErrorMessage(inputElement);
    if (message !== "") isValid = false;
  }

  if (isValid) {
    errorSpan.textContent = "✓ Looks good!";
    errorSpan.className = "error-message success";
    inputElement.setCustomValidity("");
  } else {
    errorSpan.textContent = message;
    errorSpan.className = "error-message invalid";
    inputElement.setCustomValidity(message);
  }

  return isValid;
}

// Event initialization
const inputs = document.querySelectorAll('form input');
const form = document.querySelector('form');

inputs.forEach(input => {
  input.addEventListener('input', () => validateField(input));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  let isFormValid = true;

  inputs.forEach(input => {
    if (!validateField(input)) isFormValid = false;
  });

  if (isFormValid) {
    alert("🙌 High Five! Submitted successfully!");
    form.reset();
    document.querySelectorAll('.error-message').forEach(span => span.textContent = "");
  }
});


// form rules

formRules = {
  email: {
    getErrorMessage: (input) => {
      if (input.validity.valueMissing) return "Email is required.";
      if (input.validity.typeMismatch) return "Please enter a valid email (e.g., name@example.com).";
      return "";
    }
  },
  country: {
    getErrorMessage: (input) => {
      if (input.validity.valueMissing) return "Country cannot be empty.";
      return "";
    }
  },
//   postalCode: {
//     regex: /^\d{5}$/, 
//     getErrorMessage: (input) => {
//       if (input.validity.valueMissing) return "Postal code is required.";
//       return "Must be a valid 5-digit postal code.";
//     }
//   },
  password: {
    getErrorMessage: (input) => {
      if (input.validity.valueMissing) return "Password is required.";
      if (input.validity.tooShort) return "Password must be at least 8 characters.";
      return "";
    }
  },
  confirmPassword: {
    getErrorMessage: (input) => {
      const passwordInput = document.getElementById('password');
      if (input.value !== passwordInput.value) return "Passwords do not match.";
      return "";
    }
  }
};