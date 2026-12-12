function findElement(arr: number[], value: number): number {
  if (arr.length === 0) {
    return -2;
  }
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) {
      return arr[i];
    }
  }
  return -1;
}
let arrays: number[] = [2, 5, 1, 7, 0, 9];
let num: number = findElement(arrays, 100);
console.log(num);
