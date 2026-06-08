console.log("question3");
let numbers = [1, 2, 3, 2, 4, 2, 5, 1, 1, 1];
let maxfreq=-1e9;
for(let i=0;i<numbers.length;i++){
    let cnt=0;
    for(let j=0;j<numbers.length;j++){
        if(numbers[j]===numbers[i]){
            cnt++;
        }
    }
    maxfreq=Math.max(maxfreq,cnt);
}
console.log(maxfreq);
