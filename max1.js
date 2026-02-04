//find max number between multiple numbers

const jim = 55;
const kim = 67;
const dim = 65;

if(jim > kim && jim > dim){
    console.log('Jim is bigger');
}
else if(kim > jim && kim > dim){
    console.log('Kim is bigger');
}
else{
    console.log('Dim is bigger');
}


// with function

function maxOfThree(kim, jim, dim){
    if(jim > kim && jim > dim){
        return jim;
    }
    else if(kim > jim && kim > dim){
        return kim;
    }
    else{
        return dim;
    }

}

const big = maxOfThree(kim, jim, dim);
console.log(big)