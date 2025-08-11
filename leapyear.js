function isLeapYear(year){
    if(year % 100 !==0 && year % 4 ===0){
        return 'leap Year'
    }
    else if( year % 400===0){
        return 'lear Year'
    }
    else{
        return 'its not a leapYear'
    }
}
const leapYear=isLeapYear(1604)
console.log(leapYear)