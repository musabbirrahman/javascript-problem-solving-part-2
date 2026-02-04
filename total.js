// Total price of items

const items = [
    {name: 'shampoo', price: 300},
    {name: 'shirt', price: 700},
    {name: 'pant', price: 600},
    {name: 'perfume', price: 500},
    {name: 'book', price: 1000}
];

function getShoppingTotal(products){
    let sum = 0;
    for(const product of products){
        sum = product.price + sum;
    }
    return sum;
}

const total = getShoppingTotal(items);
console.log('Total price', total);