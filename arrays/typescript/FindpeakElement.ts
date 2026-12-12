function peakElement(arr: number[]): number {
    if (arr.length === 0) {
        return -1;
    }
    let maxNumber: number = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxNumber) {
            maxNumber = arr[i];
        }
    }
    return maxNumber;
}
let arrs: number[] = [1,2,3,1];
console.log(`The answer : ${peakElement(arrs)}`);

