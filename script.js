var age =+prompt("Enter your Age:");
var gender =prompt("Enter your Gender: (Male or Female): ");
var height = +prompt("Enter Your Height (in CM):");
var weight = +prompt("Enter Your Weight (In KG): ");
var BMI = (weight/(height * height) * 10000);
var round = Math.floor(Math.round(BMI).toFixed(2));
// console.log(round);

// var round = Math.round(BMI);
// let fixed = BMI.toFixed(2);

// console.log(BMI);


 if (round  <= 18 ) {
    grade = "Underweight";
  } else if (round  >= 19 && round  <= 25) {
    grade = "Healthy";
  } else if (round  >= 26 && round  <= 31) {
    grade = "Overweight";
  } else {
    alert("Your Age: " + age + "\nYour Gender: " + gender +  "\nYour BMI : " + round  + "\nResult: Obesity!");
  }

  if (grade) {
    alert("Your Age: " + age + "\nYour Gender: " + gender +  "\nYour BMI : " + round  + "\nResult: " + grade);
  }