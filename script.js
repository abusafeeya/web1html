document.addEventListener("DOMContentLoaded", function () {
  // Show floating button after 5 seconds
  setTimeout(() => {
    document.getElementById("ebookBtn").classList.add("show");
  }, 5000);

  // Floating button click
  document.getElementById("ebookBtn").addEventListener("click", () => {
    document.getElementById("emailOverlay").style.display = "flex";
  });

  // Close overlay
  document.getElementById("overlayClose").addEventListener("click", () => {
    document.getElementById("emailOverlay").style.display = "none";
  });

  // Form submission
  const form = document.getElementById("ebookForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("successMessage").style.display = "block";
    form.style.display = "none";
    document.getElementById("ebookBtn").style.display = "none";
    form.submit(); // submits silently to Google Form or Typeform
  });
});
