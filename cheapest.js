// cheapest mobile 
const mobiles = [
    {name: 'samsung', price: 20000, camera: '20mp', color: 'black'},
    {name: 'xiomi', price: 25000, camera: '20mp', color: 'black'},
    {name: 'oppo', price: 29000, camera: '20mp', color: 'black'},
    {name: 'redmi', price: 21000, camera: '20mp', color: 'black'},
    {name: 'realmi', price: 19000, camera: '20mp', color: 'black'},
    {name: 'one plus', price: 18000, camera: '20mp', color: 'black'}
];

function cheapestPhones(phones){
    let min = phones[0];
    for(const phone of phones){
        if(phone.price < min.price){
            min = phone;
        }
    }
    return min;
}

const cheap = cheapestPhones(mobiles);
console.log(cheap)

