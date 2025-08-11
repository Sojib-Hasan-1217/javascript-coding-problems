const numbers=[57,60,74,71,54,98,88];
function bigNumber(numbers){
    let highest=numbers[0];
    for(const number of numbers){
        if(number < highest){
            highest = number;

        }
    }
    return highest;
}
const highestNumber=bigNumber(numbers);
console.log(highestNumber)