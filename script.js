const slider = document.querySelector(".slider");
const items = document.querySelectorAll(".slider .item img");
const descBox = document.getElementById("food-description");

let currentAngle = 0;
const quantity = items.length;
const anglePerItem = 360 / quantity;
let autoRotate = true;

function rotateSlider() {
  if (autoRotate) {
    currentAngle += 0.3;
    slider.style.transform = `perspective(1000px) translate(-50%, -50%) rotateX(-16deg) rotateY(${currentAngle}deg)`;
  }
}
let rotateInterval = setInterval(rotateSlider, 20);

function focusImage(index) {
  autoRotate = false;
  currentAngle = -index * anglePerItem;
  slider.style.transform = `perspective(1000px) translate(-50%, -50%) rotateX(-16deg) rotateY(${currentAngle}deg)`;

  items.forEach((i) => (i.style.transform = "scale(1)"));
  items[index].style.transform = "scale(1.3)";
}

items.forEach((img, index) => {
  img.addEventListener("click", (e) => {
    e.stopPropagation();
    focusImage(index);

    descBox.textContent = img.dataset.desc;
    descBox.classList.add("active");
  });
});

document.addEventListener("click", () => {
  descBox.classList.remove("active");
  items.forEach((i) => (i.style.transform = "scale(1)"));
  autoRotate = true;
});
