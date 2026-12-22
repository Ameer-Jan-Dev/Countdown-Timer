const startCountDown = () => {
  const countValue = parseInt(document.getElementById("countValue").value);
  const timeShow = document.getElementById("displayTime");

  timeShow.innerHTML = "";

  if (isNaN(countValue) || countValue <= 0) {
    timeShow.innerHTML = "Enter Valid Time(s)";
    console.log(timeShow.innerHTML);
  } else {
    timeShow.innerHTML = `Time Left: ${countValue}s`;
  }

  for (let i = countValue; i >= 0; i--) {
    (function (count) {
      setTimeout(
        () => {
          if (count > 0) {
            timeShow.innerHTML = `Time Left: ${count}s`;
          } else {
            timeShow.innerHTML = "Time's Up";
          }
        },
        (countValue - count) * 1000,
      );
    })(i);
  }
};
document.getElementById("startBtn").addEventListener("click", startCountDown);
