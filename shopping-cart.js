// total price with multiple quantity

const items = [
    {name: 'shampoo', price: 300, quantity: 2},
    {name: 'shirt', price: 700, quantity: 3},
    {name: 'pant', price: 600, quantity: 5},
    {name: 'perfume', price: 500, quantity: 1},
    {name: 'book', price: 1000, quantity: 2}
];

function cartTotal(products){
    let total = 0;
    for(const product of products){
        const thisProductCost = product.price * product.quantity;
        total = total + thisProductCost;
    }
    return total;
}

const shoppingCost = cartTotal(items);
console.log(shoppingCost);