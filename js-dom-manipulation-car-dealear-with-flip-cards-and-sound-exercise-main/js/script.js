"use strict";

/* -------------------------------------------------
   1) SCROLL-OBSERVER: Tildel .show-animate ved scroll
--------------------------------------------------- */
const sections = document.querySelectorAll("section");

// Overvåg scroll og aktiver .show-animate på sektioner
window.onscroll = () => {
  sections.forEach((sec) => {
    const scrollDistance = window.scrollY;
    const secDistance = sec.offsetTop;

    if (scrollDistance >= secDistance) {
      sec.classList.add("show-animate");
    } else {
      sec.classList.remove("show-animate");
    }
  });
};

/* -------------------------------------------------
   2) HOVER-EFFEKT PÅ FØRSTE SEKTION (eksempel)
--------------------------------------------------- */
const sectionOne = document.querySelector(".sec1");

if (sectionOne) {
  sectionOne.addEventListener("mouseover", function () {
    this.classList.add("scale");
  });

  sectionOne.addEventListener("mouseout", function () {
    this.classList.remove("scale");
  });
}


// NYT NYT Vanilla JS

const audioCar = new Audio("../sound/car-engine-sound.mp3")

const carCard1 = document.querySelector("#car1");
const carCard2 = document.querySelector("#car2");
const carCard3 = document.querySelector("#car3");

if (carCard1) {
   carCard1.addEventListener("click", function(){
      audioCar.play();
      carCard1.classList.toggle("flipped");
   });
}

if (carCard2) {
   carCard2.addEventListener("click", function(){
      audioCar.play();
      carCard2.classList.toggle("flipped");
   });
}

if (carCard3) {
   carCard3.addEventListener("click", function(){
      audioCar.play();
      carCard3.classList.toggle("flipped");
   });
}

