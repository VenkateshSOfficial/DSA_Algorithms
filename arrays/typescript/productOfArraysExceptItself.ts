function exceptProduct(nums:number[]):number[]{
    let n=nums.length;
    let result:number[]=new Array(n);
    let prefix:number[]=new Array(n);
    let suffix:number[]=new Array(n);

    let product=1;
    for(let i=0;i<n;i++){
        product*=nums[i];
        prefix[i]=product;
    }
    product=1;
    for(let i=n-1;i>0;i--){
        product*=nums[i];
        suffix[i]=product;
    }
    result[0]=suffix[1];
    result[n-1]=prefix[n-2];

    for(let i=1;i<n-1;i++){
        result[i]=prefix[i-1]*suffix[i+1];
    }
    return result;
}
console.log(`The ans : ${exceptProduct([1,2,3,4])}`);
