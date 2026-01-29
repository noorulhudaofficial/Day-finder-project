function findDay() {

  let day = Number(document.getElementById("dayInput").value);
  let dayName;
  
  switch (day) {
    case 1:
      dayName = "Monday";
      break;

    case 2:
      dayName = "Tuesday";
      break;

    case 3:
      dayName = "Wednesday";
      break;

    case 4:
      dayName = "Thursday";
      break;

    case 5:
      dayName = "Friday";
      break;

    case 6:
      dayName = "Saturday";
      break;

    case 7:
      dayName = "Sunday";
      break;

    default:
      dayName = "Invalid Day ❌";
  }

  document.getElementById("result").innerText =
    "The day is: " + dayName;
}
