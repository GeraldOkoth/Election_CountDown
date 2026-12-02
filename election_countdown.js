const fullDateElement = document.getElementById("fulldate");
const yearElement = document.getElementById("year");
const monthElement = document.getElementById("month");
const dayElement = document.getElementById("day");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const electionDate = new Date("2027-08-09T05:00:00Z");

electionDate.setHours(electionDate.getHours() + 5);




let timer;

function showCountDown() {
  yearElement.textContent = electionDate.getFullYear();
  monthElement.textContent = electionDate.getMonth() + 1;
  dayElement.textContent = electionDate.getDate();
  hoursElement.textContent = electionDate.getHours();
  minutesElement.textContent = electionDate.getMinutes();
  secondsElement.textContent = electionDate.getSeconds();
  timer = setInterval(showCountDown, 1000);
}


