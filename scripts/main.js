/* Please DO NOT edit this code, even to practice editing on GitHub. */

// Image switcher code

const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/firefox-icon.png") {
    myImage.setAttribute("src", "images/firefox2.png");
  } else {
    myImage.setAttribute("src", "images/firefox-icon.png");
  }
});

// Personalized welcome message code

let myButton1 = document.querySelector("#btn_change_user");
let myHeading = document.querySelector("h1");

function setUserName() {
  let myOldName = localStorage.getItem("name");
  let myName = prompt("Please enter your name.");
  if (!myName) {
    if (myOldName) {
      localStorage.removeItem("name");
      myName = "anonymous";
      myHeading.textContent = "Mozilla is cool, " + myName;
    } else {
      setUserName();
    }
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = "Mozilla is cool, " + myName;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  let storedName = localStorage.getItem("name");
  myHeading.textContent = "Mozilla is cool, " + storedName;
}

myButton1.addEventListener("click", () => {
  setUserName();
});
