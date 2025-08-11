const names=['sojib','rajib','akib','sojib','rahim','karim','akib','rajib'];

function findDuplicate(array){
    let final=[];
    for(const name of array){
        if(final.includes(name)===false){
            final.push(name)
        }
    }
    return final
}
const result=findDuplicate(names)
console.log('final array is :',result)