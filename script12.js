console.log("question12");
function createreport(avgmarks,user){
    let x={
        name:user,
        avg:avgmarks
    };
    if(avgmarks>=60){
        x.grade="A";
    }else{
        x.grade="C";
    }
    return x;
}
function makereports(students){
    let reports=[];
    for(let student of students){
        let sum = 0;
        let arr=student.marks;
        for(let el of arr){
            sum+=el;
        }
        let obj=createreport(sum/3,student.name);
        reports.push(obj);
    }
    return reports;
}
let studentsofMNIT = [
  {
    name: "Anas",
    marks: [90, 95, 95],
  },
  {
    name: "nagma",
    marks: [95, 95, 95],
  },
  {
    name: "Aman",
    marks: [50, 60, 40],
  },
];
console.log(makereports(studentsofMNIT));
