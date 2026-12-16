function updateTime() {
  //new york
  let newYorkTime = document.querySelector("#new-york .time");
  let newYorkDate = document.querySelector("#new-york .date");
  let nyTime = moment()
    .tz("America/New_York")
    .format("h:mm:ss [<small>]A[</small>]");
  let nyDate = moment().tz("America/New_York").format("MMMM Do, YYYY");
  newYorkTime.innerHTML = nyTime;
  newYorkDate.innerHTML = nyDate;

  //chicago
  let chicagoTime = document.querySelector("#chicago .time");
  let chicagoDate = document.querySelector("#chicago .date");
  let cTime = moment()
    .tz("America/Chicago")
    .format("h:mm:ss [<small>]A[</small>]");
  let cDate = moment().tz("America/Chicago").format("MMMM Do, YYYY");
  chicagoTime.innerHTML = cTime;
  chicagoDate.innerHTML = cDate;

  //amsterdam
  let amsterdamTime = document.querySelector("#amsterdam .time");
  let amsterdamDate = document.querySelector("#amsterdam .date");
  let aTime = moment()
    .tz("Europe/Amsterdam")
    .format("h:mm:ss [<small>]A[</small>]");
  let aDate = moment().tz("Europe/Amsterdam").format("MMMM Do, YYYY");
  amsterdamTime.innerHTML = aTime;
  amsterdamDate.innerHTML = aDate;
}

updateTime();
setInterval(updateTime, 1000);
