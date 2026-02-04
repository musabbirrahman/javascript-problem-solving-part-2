// find the tallest person

const heights = [65, 66, 67, 60, 55, 69, 70];

function getMax(numbers){
    let max = numbers[0]
    for(const number of numbers){
        if(number > max){
            max = number;
        }
    }
    return max;
}

const max = getMax(heights);
console.log('Max number is', max)