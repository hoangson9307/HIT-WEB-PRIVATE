const usernameEle = document.getElementById("username");
const passwordEle = document.getElementById("password");
const emailEle = document.getElementById("email");
const btnEle = document.getElementById("btn");

console.log({ usernameEle });
console.log({ passwordEle });

btnEle.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Value: ", usernameEle.value);
  const usernameRegex = /^[a-z]{1,8}$/;

  console.log("Value: ", passwordEle.value);
  const passwordRegex = /^[A-Z] [a-z] [0-9]{1-8} $/;

  if (usernameRegex.test(usernameEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("Sai");
  }

  if (passwordRegex.test(passwordEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("Sai");
  }
});
