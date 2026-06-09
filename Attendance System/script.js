let students = [
  { name: "Ritik", present: true },
  { name: "Aman", present: false },
  { name: "Priya", present: true },
];
function countp(students) {
  let numP = 0;
  for (let student of students) {
    if (student.present === true) {
      numP++;
    }
  }
  return numP;
}
function counta(students) {
  let numA = 0;
  for (let student of students) {
    if (student.present === false) {
      numA++;
    }
  }
  return numA;
}
function getpresentStudent(students) {
  let obj = [];
  for (let student of students) {
    if (student.present === true) {
      obj.push(student.name);
    }
  }
  return obj;
}
console.log(countp(students));
console.log(counta(students));
console.log(getpresentStudent(students));
