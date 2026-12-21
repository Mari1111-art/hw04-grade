//მეოთხე დავალება
//grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}
console.log(grade);
const result = score >= 51 ? "passed" : "not passed";
console.log(result);

switch (grade) {
  case "A":
    console.log("excellent!");
    break;
  case "B":
    console.log("very good!");
    break;
  case "C":
    console.log("good!");
    break;
  case "D":
    console.log("satisfactory");
    break;
  case "E":
    console.log("sufficient");
    break;
  case "F":
    console.log("failed");
    break;
  default:
    console.log("invalid grade");
    break;
}
