console.log("question6");
let employees= {
 aman:25000,
 ritik:50000,
 priya:45000
}
let maxsalary=-1e9;
for(let key in employees){
    maxsalary=Math.max(maxsalary,employees[key]);
}
console.log(maxsalary);