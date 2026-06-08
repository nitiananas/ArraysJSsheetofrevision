console.log("question2")
let marks = [80, 90, 70, 85, 95];
let sum=marks.reduce((acc,n)=>
    acc+n
,0)
console.log((sum/marks.length));
