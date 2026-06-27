// Navbar shadow effect on scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".custom-navbar");

  if (window.scrollY > 50) {
    navbar.style.padding = "10px 0";
  } else {
    navbar.style.padding = "15px 0";
  }
});

// Simple enquiry form success message
const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();

    formMessage.textContent = "Thank you! Your enquiry has been submitted successfully.";
    enquiryForm.reset();
  });
}