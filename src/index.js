function updateTime() {
  //new york
  let newYork = document.querySelector("#new-york");
  if (newYork) {
    let newYorkTime = document.querySelector("#new-york .time");
    let newYorkDate = document.querySelector("#new-york .date");
    let nyTime = moment().tz("America/New_York");
    let nyDate = moment().tz("America/New_York");
    newYorkTime.innerHTML = nyTime.format("h:mm:ss [<small>]A[</small>]");
    newYorkDate.innerHTML = nyDate.format("MMMM Do, YYYY");
    }
    
    //butler 
    let london = document.querySelector("#london");
    if (london) {
      let londonTime = document.querySelector("#london .time");
      let londonDate = document.querySelector("#london .date");
      let lTime = moment().tz("Europe/London");
      let lDate = moment().tz("Europe/London");
      londonTime.innerHTML = lTime.format("h:mm:ss [<small>]A[</small>]");
      londonDate.innerHTML = lDate.format("MMMM Do, YYYY");
    }

  //chicago
  let chicago = document.querySelector("#chicago");
  if (chicago) {
    let chicagoTime = document.querySelector("#chicago .time");
    let chicagoDate = document.querySelector("#chicago .date");
    let cTime = moment().tz("America/Chicago");
    let cDate = moment().tz("America/Chicago");
    chicagoTime.innerHTML = cTime.format("h:mm:ss [<small>]A[</small>]");
    chicagoDate.innerHTML = cDate.format("MMMM Do, YYYY");
  }

  //amsterdam
  let amsterdam = document.querySelector("#amsterdam");
  if (amsterdam) {
    let amsterdamTime = document.querySelector("#amsterdam .time");
    let amsterdamDate = document.querySelector("#amsterdam .date");
    let aTime = moment().tz("Europe/Amsterdam");
    let aDate = moment().tz("Europe/Amsterdam");
    amsterdamTime.innerHTML = aTime.format("h:mm:ss [<small>]A[</small>]");
    amsterdamDate.innerHTML = aDate.format("MMMM Do, YYYY");
  }
}

function displayCity(event) {
    let timeZones = event.target.value;
    if (timeZones === "current") {
        timeZones = moment.tz.guess();
    }
  let cityName = timeZones.replace("_", " ").split("/")[1];
  let time = moment().tz(timeZones);
  let allCities = document.querySelector(".cities");
  allCities.innerHTML += `
      <div class="city" id="new-york">
        <h2>${cityName}</h2>
        <div class="date-and-time"><span class="date">${time.format("MMMM Do, YYYY")}</span><span class="time">${time.format("h:mm:ss")}<small> ${time.format("A")}</small></span></div>
        </div>
        <a href="index.html">Back</a>`;
}

updateTime();
setInterval(updateTime, 1000);

let selectCities = document.querySelector("#cities");
selectCities.addEventListener("change", displayCity);
