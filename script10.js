console.log("question10");
function getadults(users){
    let arr=[];
    for(let user of users){
        for(let key in user){
            if(key=="age" && user[key]>=18){
                arr.push(user[key]);
            }
        }
    }
    return arr;
}
let Xusers = [
  { name: "Ritik", age: 20 },
  { name: "Aman", age: 16 },
  { name: "Priya", age: 25 },
];
console.log(getadults(Xusers))