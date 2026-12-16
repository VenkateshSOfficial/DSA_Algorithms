function findMajorityElement(nums: number[]): number {
  let count: number = 0;
  let majorityElement = 0;
  for (let eachNum of nums) {
    if (count === 0) {
      majorityElement = eachNum;
    }
    if (eachNum === majorityElement) {
      count++;
    } else {
      count--;
    }
  }
  return majorityElement;
}

let majorAns=findMajorityElement([2,2,1,1,1,2,2,1,1]);
console.log(`Major element : ${majorAns}`);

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
