// 🎉 PART 1: EVENT HANDLING

// Click event that shows a message
document.getElementById("clickBtn").addEventListener("click", () => {
  document.getElementById("message").textContent = "You clicked the button! 🎊";
});


// 🌗 PART 2: INTERACTIVE FEATURE #1 - DARK MODE TOGGLE

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});


// ➕ PART 2: INTERACTIVE FEATURE #2 - COUNTER

let count = 0;
const counter = document.getElementById("counter");

document.getElementById("increase").addEventListener("click", () => {
  count++;
  counter.textContent = count;
});

document.getElementById("decrease").addEventListener("click", () => {
  count--;
  counter.textContent = count;
});


// 📋✅ PART 3: FORM VALIDATION

document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent page reload

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const messages = document.getElementById("formMessages");

  messages.innerHTML = ""; // clear previous messages
  let errors = [];

  // Validate name
  if (name.length < 2) {
    errors.push("Name must be at least 2 characters.");
  }

  // Validate email using regex
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.push("Please enter a valid email address.");
  }

  // Validate password
  if (password.length < 6) {
    errors.push("Password must be at least 6 characters.");
  }

  // Output errors or success message
  if (errors.length > 0) {
    messages.style.color = "red";
    messages.innerHTML = errors.join("<br>");
  } else {
    messages.style.color = "green";
    messages.textContent = "Form submitted successfully! ✅";
    this.reset();
  }
});

