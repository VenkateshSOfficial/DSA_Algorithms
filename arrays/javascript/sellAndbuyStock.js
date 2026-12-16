function maxProfit(arr) {
  let minVal = arr[0];
  let profit = 0;
  for (let i = 1; i < arr.length; i++) {
    minVal = Math.min(minVal, arr[i]);
    profit = Math.max(profit, arr[i] - minVal);
  }
  return profit;
}

console.log(`The profit : ${maxProfit([7, 0, 1, 3, 6, 4])}`);
