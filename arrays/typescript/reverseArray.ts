function reverseArray(arr:number[]|string[],start:number,end:number):number[]|string[]|number{
  if(arr.length<=0){
    return -1;
  }
  console.log(`Array before reversing : ${arr}`)
    while(start<=end){
        let temp=arr[start];
        arr[start]=arr[end];
        arr[end]=temp;
        start++;
        end--
    }
    return arr;
}
let ar:number[]=[1,2,3,4,5];
let reversedArrayAnswe=reverseArray(ar,0,ar.length-1);
console.log(`The reversed array : ${reversedArrayAnswe}`);