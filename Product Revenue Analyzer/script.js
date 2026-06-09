let products = [
  {
    name: "Mouse",
    price: 500,
    sold: 20,
  },
  {
    name: "Keyboard",
    price: 1000,
    sold: 10,
  },
];

function revenueperproduct(sellproducts){
    const result = [];
    for (const product of sellproducts) {
        const obj = {
            productname: product.name,
            revenue: product.price * product.sold,
        };
        result.push(obj);
    }
    return result;
}
function totalrevenue(sellproducts){
    let total=0;
    for(let product of sellproducts){
        total +=product.price*product.sold;
    }
    return total;
}
function bestselling(products){
    let freq=-1e9;
    let bestseller;
    for(let product of products){
        if(product.sold>freq){
            bestseller=product.name;
            freq=product.sold;
        }
    }
    return bestseller;
}
console.log(revenueperproduct(products));
console.log(totalrevenue(products));
console.log(bestselling(products));
