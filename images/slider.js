const sliderContent = [
  {
    id: 1,
    title: "Slider number 1",
    discription: "google",
    link: "https:/www.google.com",
    linkText: "Go to google",
    image: "hero.jpeg",
  },
  {
    id: 2,
    title: "Slider number 2",
    discription: "twitter",
    link: "https:/www.x.com",
    linkText: "Go to x",
    image: "hero2.jpeg",
  },
  {
    id: 3,
    title: "Slider number 3",
    discription: "instagram",
    link: "https:/www.instagram.com",
    linkText: "Go to instagram",
    image: "hero3.jpeg",
  },
];
const sliderSection = document.querySelector("#hero");

function renderSlider(index) {
  const slider = sliderContent[index];
  const sliderContainer = document.createElement("div");
  sliderContainer.innerHTML = `
        <h2>${slider.title}</h2>
        <p>${slider.description}</p>
        <a href="${slider.link}">${slider.linkText}</a>
        <img src="${slider.image}" alt="${slider.title}">
    `;
  sliderSection.innerHTML = "";
  sliderSection.appendChild(sliderContainer);
}
//for (let i = 0; i < sliderContent.length; i++) {
// setTimeout(() => {
//   renderSlider(i);
// }, i * 3000);
//} // Change slide every 3 seconds

const maxCounter = sliderContent.length - 1;
let currentIndex = 0;
setInterval(() => {
  renderSlider(currentIndex);
  if (currentIndex === maxCounter) {
    currentIndex = 0;
  } else {
    currentIndex++;
  }
}, 3000); // Change slide every 3 seconds

//setTimeOut
setTimeout(function logMessage() {
  document.querySelector("aside").style.display = "block";
}, 10000000);
