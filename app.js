function updateTimeRemaining() {
  const now = new Date();
  const localTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Dhaka" }));

  // Time remaining today
  const endOfDay = new Date(localTime);
  endOfDay.setHours(23, 59, 59, 999);
  const remainingToday = endOfDay - localTime;
  const hoursRemainingToday = Math.floor(remainingToday / (1000 * 60 * 60));
  const minutesRemainingToday = Math.floor((remainingToday % (1000 * 60 * 60)) / (1000 * 60));
  const secondsRemainingToday = Math.floor((remainingToday % (1000 * 60)) / 1000);

  document.getElementById('todayTime').textContent = `${hoursRemainingToday} hours, ${minutesRemainingToday} minutes, ${secondsRemainingToday} seconds`;

  // Time remaining this year
  const endOfYear = new Date(localTime.getFullYear(), 11, 31, 23, 59, 59, 999);
  const remainingThisYear = endOfYear - localTime;
  const hoursRemainingThisYear = Math.floor(remainingThisYear / (1000 * 60 * 60));
  const minutesRemainingThisYear = Math.floor((remainingThisYear % (1000 * 60 * 60)) / (1000 * 60));
  const secondsRemainingThisYear = Math.floor((remainingThisYear % (1000 * 60)) / 1000);

  document.getElementById('yearTime').textContent = `${hoursRemainingThisYear} hours, ${minutesRemainingThisYear} minutes, ${secondsRemainingThisYear} seconds`;

  // Time remaining for future years
  const futureDates = [5, 10, 20, 30, 40, 50];
  const futureTimes = futureDates.map(years => {
    const futureDate = new Date(localTime.getFullYear() + years, 11, 31, 23, 59, 59, 999);
    const remainingFuture = futureDate - localTime;
    const hoursRemainingFuture = Math.floor(remainingFuture / (1000 * 60 * 60));
    const minutesRemainingFuture = Math.floor((remainingFuture % (1000 * 60 * 60)) / (1000 * 60));
    const secondsRemainingFuture = Math.floor((remainingFuture % (1000 * 60)) / 1000);
    return { years, hoursRemainingFuture, minutesRemainingFuture, secondsRemainingFuture };
  });

  const futureContainer = document.getElementById('futureTimes');
  futureTimes.forEach(future => {
    const futureElem = document.createElement('p');
    futureElem.textContent = `${future.years} years from now: ${future.hoursRemainingFuture} hours, ${future.minutesRemainingFuture} minutes, ${future.secondsRemainingFuture} seconds`;
    futureContainer.appendChild(futureElem);
  });
}

// Update time every second
setInterval(updateTimeRemaining, 1000);

// Initial call to display the time immediately
updateTimeRemaining();
