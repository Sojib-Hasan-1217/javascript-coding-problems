const numbers = [5,6,11,12,98, 5];
function repeat(numbers){
    const target =25;
    let count=0;
    for(const number of numbers){
        if(number === target){
            count++;
        }
    }
    return count;
}
const countResult=repeat(numbers)
console.log(countResult)