const title = document.querySelector(".title");
const body = document.querySelector("body");
const footer = document.querySelector("footer");

document.querySelector("button").addEventListener("click", () => {
  title.textContent = "dog photos";
  body.classList.toggle("dark");
  footer.classList.toggle("dark");
});
