import * as student from "./pqmodule.js";

console.log(student.getStudentName("Kriti"));
console.log(student.getMarks(85));
console.log(student.getResult(85));



















async function loadStudentModule() {
  try {
    const module = await import("./pqmodule.js");

    console.log(module.getStudentName("Rahul"));
    console.log(module.getResult(30)); // Bonus

  } catch (error) {
    console.log("Error loading module");
  }
}

loadStudentModule();
