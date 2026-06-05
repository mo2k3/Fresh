document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
//get form values and trim whitespace
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const category = document.getElementById("category").value;
  const message = document.getElementById("message").value.trim();
//check if any field is empty
  if (fullName === "" || email === "" || category === "" || message === "") {
    alert("Please complete all fields before submitting.");
    return;
  }
//validate email format
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }
//display success message
  alert("Form submitted successfully.");
  this.reset();
});