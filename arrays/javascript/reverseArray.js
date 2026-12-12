function reversedArray(arr,start,end){
    if(arr.length<=0){
        return -1;
    }
    console.log(`Array before reversing : ${arr}`);
    while(start<=end){
        let temp=arr[start];
        arr[start]=arr[end];
        arr[end]=temp;
        start++;
        end--;
    }
    return arr;
}
let arr=[1,2,3,4,5]
let reversed=reverseArray(arr,0,arr.length-1);
console.log(`Array after reversing : ${reversed}`);