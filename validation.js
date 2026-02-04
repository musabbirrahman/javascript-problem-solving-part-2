function multiply(num1, num2){
    if(typeof num1 !== 'number' || typeof num2 !== 'number'){
        return 'Only number is allowed'
    }
    const result = num1 * num2;
    return result;
}

const result = multiply('5', 7);
console.log(result);


function fullName(first, second){
    if(typeof first !== 'string'){
        return 'First name should be string';
    }
    else if(typeof second !== 'string'){
        return 'Second name should be string';
    }
    const fullForm = first + ' ' + second;
    return fullForm;
}

const name = fullName('datu', 'Vai');
console.log(name);


function priceOfItem(product){
    if(typeof product !== 'object'){
        return 'object needed'
    }
    else if(typeof product.price !== 'number'){
        return 'price should be number'
    }
    const price = product.price;
    return price;
}
const product = {
    name: 'chiruni',
    price: 50,
    color: 'red'
};
const price = priceOfItem(product);
console.log(price);

function getSecond(numbers){
    if(Array.isArray(numbers) === false){
        return 'should be an array'
    }
    const second = numbers[1];
    return second;
}

const array = [1, 2, 3, 4, 5];
const arrayNumber = getSecond(array);
console.log(arrayNumber)