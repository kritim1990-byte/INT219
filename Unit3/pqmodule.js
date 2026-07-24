export function getStudentName(name) {
  return "Student: " + name;
}

export function getMarks(marks) {
  return "Marks: " + marks;
}

export function getResult(marks) {
  return marks >= 40 ? "Pass" : "Fail";
}
