const sample='I am learning Programming to become a programmer'
function findLongword(sentence){
    const array=sentence.split(' ');
    let maxleng=0;
    let longword='';
    for(const word of array){
        if(word.length > maxleng){
            maxleng =word.length;
            longword=word;
        }
    }
    return longword;
}
const finalword=findLongword(sample);
console.log('The Longest word is :',finalword,finalword.length)