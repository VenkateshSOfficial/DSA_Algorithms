function profit(arr: number[]): number {
    let minValueSoFar: number = arr[0];
    let profit = 0;
    for (let i = 1; i < arr.length; i++) {
        minValueSoFar = Math.min(minValueSoFar, arr[i]);
        profit = Math.max(profit, arr[i] - minValueSoFar);
    }
    return profit;
}

console.log(`The profit : ${profit([7, 0, 1, 3, 6, 4])}`);