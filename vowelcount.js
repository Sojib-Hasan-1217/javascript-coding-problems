const sentence = 'i am a webdeveloper , i speed six hour daily for my course';
function findVowel(sentence) {
    let vowels = 0;
    for (const alphabet of sentence) {
        if (alphabet === 'a' || alphabet === 'e' || alphabet === 'i' || alphabet === 'o' || alphabet === 'u') {
            vowels++;
        }
    }

    return vowels;
}
const totalVowel = findVowel(sentence);
console.log('total vowel number is:', totalVowel)