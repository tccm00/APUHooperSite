// contact.js
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (!email.includes("@")) {
    alert("Please enter a valid email.");
    return;
  }

  alert("Thank you, " + name + "! We’ll get back to you soon.");
});
