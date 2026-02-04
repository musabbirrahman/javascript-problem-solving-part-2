// highest number will get a strawberry.

const rakib = 50;
const imran = 66;
if(rakib > imran){
    console.log('Rakib will get the strawberry')
}
else{
    console.log('Imran will get the strawberry');
}

//Using function

function maxNumber(num1, num2){
    if(num1 > num2){
        return num1;
    }
    else{
        return num2;
    }
}

const numbers = maxNumber(77, 84);
console.log('Max number is', numbers);