function inchToFeet(inch){
    const feet=inch/12;
    const feetConvert=parseInt(feet);
    const remainer=inch% 12;
    const result= feetConvert+" ft "+remainer+' inch'
    return result;
    
}
const converted=inchToFeet(75)
console.log(converted);