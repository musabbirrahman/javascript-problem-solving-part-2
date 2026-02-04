// lowest price of a mobile from many mobiles

const prices = [30000, 20000, 25000, 100000, 50000, 14000];

function getMin(numbers){
    let min = numbers[0];
    for(let number of numbers){
        if(number < min){
            min = number;
        }
    }
    return min;
}

const lowestPrice = getMin(prices);
console.log(lowestPrice);