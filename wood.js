function totalPrice(pantQuantity,shirtQuantity,shoeQuantity){
    const shirtPrice=500;
    const pantPrice=700;
    const shoePrice=900;

    const totalShirtPrice=shirtQuantity * shirtPrice;
    const totalPantPrice=pantPrice * pantQuantity;
    const totalShoePrice=shoePrice * shoeQuantity;
    const totalPrice= totalPantPrice + totalShirtPrice+ totalShoePrice;
    return totalPrice;
}
const eidMarketPrice=totalPrice(2,3,2)
console.log('My Eid Market Price is :',eidMarketPrice)