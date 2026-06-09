let products=[];
let x=0;
function addProduct(productname,value,qty){
    let obj={}
    x++;
    obj.id=x;
    obj.name=productname;
    obj.price=value;
    obj.stock=qty;
    products.push(obj);
    return "Product Added Succesfully";
}
function removeProduct(y){
    products=products.filter(product=>product.id!=y);
    return "Product Removed Succesfully";
}
function updatestock(y,val){
    for(product of products){
        if(product.id==y){
            product.stock=val;
        }
    }
    return "Stock Updated Succesfully";
}
function purchaseProduct(y,val){
    for (product of products) {
      if (product.id == y) {
        product.stock -= val;
      }
    }
    return "Product sell Succesfully";
}
function getInventoryValue(products){
    let value=0;
    for(product of products){
        value+=(product.price * product.stock);
    }
    return value;
}
console.log(addProduct("Shoes",7899,2));
console.log(addProduct("Pants",899,4));
console.log(addProduct("Shirt",799,4));
console.log(addProduct("Macbook",78999,1));
console.log(addProduct("Table",999,1));
console.log(removeProduct(1));
console.log(updatestock(2,8));
console.log(purchaseProduct(2,2));
console.log(getInventoryValue(products));

console.log(products);










// addProduct();
// removeProduct();
// updateStock();
// purchaseProduct();
// getInventoryValue();
