const numbers=[12,32,45,53,22,41,11,92,29,111];

function oddAvg(array){
    let odd=[];
    for(const number of array){
        // console.log(number);
        if(number % 2 ===1){
          odd.push(number);
        }
    }
   const count=odd.length;
   let sum=0;
   for(const element of odd){
    sum = sum+ element

   }
   const avg=sum / count;
   return avg;
   
}

const avg=oddAvg(numbers);
console.log('the avarage of of numbers is: ',avg)