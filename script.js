// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("Website loaded successfully!");

  // Add click effects to social buttons
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`Opening ${btn.textContent} link...`);
    });
  });

  // Animate images on hover
  const images = document.querySelectorAll(".images img");
  images.forEach(img => {
    img.addEventListener("mouseover", () => {
      img.style.transform = "scale(1.1)";
      img.style.transition = "transform 0.3s ease";
    });
    img.addEventListener("mouseout", () => {
      img.style.transform = "scale(1)";
    });
  });

  // Smooth scroll for internal links (if you add sections later)
  const links = document.querySelectorAll("a[href^='#']");
  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth"
      });
    });
  });
});