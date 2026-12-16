function majority(nums){
    let count=0;
    let majorityVal=0;
    for(let num of nums){
        if(count===0){
            majorityVal=num;
        }
        if(num===majorityVal){
            count++;
        }else{
            count--;
        }
    }
    return majorityVal;
}

console.log(`The ans : ${majority([3,2,3])}`);

/* 

let's have 2 variables
count and major
traverse alrong the array by each element
ex : [3,2,3]
count=0;
majorElement=3 (arr[0] element)
traversing to next element -> arr[1]=2
when count is 0 as per condition the major element should change to current element
now majorElement=2

traversing to next element -> arr[2]=3
count=1;  end of the loop
final ans =3;

*/