// slayper
    const slides = document.querySelectorAll('.slide'); // barcha rasmlar
    let current = 0; 

    function showSlide(index) {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
                slide.style.opacity = 1; 
            } else {
                slide.classList.remove('active');
                slide.style.opacity = 0; 
            }
        });
    }


    document.getElementById('next').addEventListener('click', () => {
        current = (current + 1) % slides.length; 
        showSlide(current);
    });


    document.getElementById('prev').addEventListener('click', () => {
        current = (current - 1 + slides.length) % slides.length; 
        showSlide(current);
    });

  
    setInterval(() => {
        current = (current + 1) % slides.length;
        showSlide(current);
    }, 5000);

    
    showSlide(current);




// soat
// 1 soatlik countdown
let totalSeconds = 60 * 60;

const h = document.getElementById("h");
const m = document.getElementById("m");
const s = document.getElementById("s");

function updateTimer() {
  if (totalSeconds <= 0) return;

  totalSeconds--;

  let hours = Math.floor(totalSeconds / 3600);
  let minutes = Math.floor((totalSeconds % 3600) / 60);
  let seconds = totalSeconds % 60;

  h.innerText = String(hours).padStart(2, "0");
  m.innerText = String(minutes).padStart(2, "0");
  s.innerText = String(seconds).padStart(2, "0");
}

setInterval(updateTimer, 1000);
updateTimer();










// slayper kichik
const slider = document.getElementById("slider");
const wrapper = slider.parentElement;

let index = 0;
const gap = 20;


function itemWidth() {
  return slider.children[0].offsetWidth + gap;
}


function maxTranslate() {
  return slider.scrollWidth - wrapper.offsetWidth;
}

function updateSlider() {
  const translateX = index * itemWidth();

  if (translateX >= maxTranslate()) {
    slider.style.transform = `translateX(-${maxTranslate()}px)`;
    index = Math.floor(maxTranslate() / itemWidth());
  } else {
    slider.style.transform = `translateX(-${translateX}px)`;
  }
}

function nextSlide() {
  index++;
  updateSlider();
}

function prevSlide() {
  if (index > 0) {
    index--;
    slider.style.transform = `translateX(-${index * itemWidth()}px)`;
  }
}


const hearts = document.querySelectorAll(".heart");

hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("text-red-500");

    if (heart.innerText === "♡") {
      heart.innerText = "♥";
    } else {
      heart.innerText = "♡";
    }
  });
});
