const btn = document.getElementById("svg-btn");
const socials = document.querySelector(".socials");

btn.addEventListener("click", () => {
  // Just toggle both classes
  socials.classList.toggle("show");
  btn.classList.toggle("active");
});
