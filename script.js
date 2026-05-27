const button = document.getElementById("calculateBtn");

button.addEventListener("click", () => {

  const dob = document.getElementById("dob").value;
  const result = document.getElementById("result");

  if(dob === ""){
    result.innerHTML = "Please select your birth date";
    return;
  }

  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  result.innerHTML = `You are ${age} years old`;
});