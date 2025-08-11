function celsiToFahren(celsius) {
    const fahenheit = celsius * 1.8 + 32;
    return fahenheit;

}
const fahrenheit = celsiToFahren(33);
console.log('Fahrenheit degree is:', fahrenheit,'F')
