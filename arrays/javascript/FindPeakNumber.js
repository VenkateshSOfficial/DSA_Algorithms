function peak(arr) {
    if (arr.length === 0) {
        return -1;
    }
    let maxValue = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxValue) {
            maxValue = arr[i];
        }
    }
    return maxValue;
}

console.log(`The answer is : ${peak([1,2,3,4,5,3,2,1])}`);