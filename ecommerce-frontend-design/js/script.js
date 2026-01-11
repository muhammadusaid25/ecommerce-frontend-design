// Search bar (dummy)
const searchInput = document.querySelector('.search input');

searchInput.addEventListener('click', () => {
  console.log("Product Searched..!!")
});


// Timer 

 let days = 4;
  let hours = 13;
  let minutes = 34;
  let seconds = 56;

  const dayss = document.getElementById("days");
  const hourss = document.getElementById("hours");
  const minutess = document.getElementById("minutes");
  const secondss = document.getElementById("seconds");

  function updateTimer() {
    seconds--;

    if (seconds < 0) {
      seconds = 59;
      minutes--;
    }

    if (minutes < 0) {
      minutes = 59;
      hours--;
    }

    if (hours < 0) {
      hours = 23;
      days--;
    }

    if (days < 0) {
      days = 0;
      hours = 0;
      minutes = 0;
      seconds = 0;
      return;
    }

    dayss.textContent = String(days).padStart(2, "0");
    hourss.textContent = String(hours).padStart(2, "0");
    minutess.textContent = String(minutes).padStart(2, "0");
    secondss.textContent = String(seconds).padStart(2, "0");
  }

  setInterval(updateTimer, 1000);
