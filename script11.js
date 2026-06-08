console.log("question11");
function total(cart){
    let sum=0;
    for(let item of cart){
        sum+=(item.price*item.qty);
    }
    return sum;
}
let cart = [
  { name: "Mouse", price: 500, qty: 2 },
  { name: "Keyboard", price: 1000, qty: 1 },
  { name: "Monitor", price: 10000, qty: 1 },
];
console.log(total(cart));
