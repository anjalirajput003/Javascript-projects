const h3 = document.getElementById("code");
const generateColorBtn = document.getElementById("genColor");
const body = document.querySelector("body");

function randomColor() {
  // let redColor = Math.floor(Math.random() * 255);
  // let greenColor = Math.floor(Math.random() * 255);
  // let blueColor = Math.floor(Math.random() * 255);

  //   let generateRandomColor = `#${redColor}${greenColor}${blueColor}`;
  //   console.log(generateRandomColor);

  //   h3.innerText = generateRandomColor;

  //   body.style.backgroundColor = generateRandomColor;

  let color =
    "#" +
    Math.floor(Math.random() * 16777215)
      .toString(16)
      .padStart(6, "0");

  h3.innerText = color;
  body.style.backgroundColor = color;
}

generateColorBtn.addEventListener("click", randomColor);
