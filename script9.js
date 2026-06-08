console.log("question9");
function dynamicsum(...numbers){
    let sum=0;
    for(let num of numbers){
        sum+=num;
    }
    return sum;
}
console.log(dynamicsum(1,2,3,4,5));
