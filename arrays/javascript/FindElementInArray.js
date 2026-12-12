function findElementInArray(arr, value) {
    if (arr.length === 0) {
        return -2;
    }
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return arr[i];
        }
    } return -1;
}
let arr=[2,5,8,6,0,9,11]
let ans=findElementInArray(arr,5);
console.log(ans);