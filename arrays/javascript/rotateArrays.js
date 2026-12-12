function rotatingArrays(arr, k) {
  console.log(`Array before rotating : ${arr}`);
  k %= arr.length;
  reversingArrays(arr, 0, arr.length - 1);
  reversingArrays(arr, 0, k - 1);
  reversingArrays(arr, k, arr.length - 1);
  console.log(`Array after rotating : ${arr}`);
}
function reversingArrays(arr, start, end) {
  if (arr.length === 0) {
    return -1;
  }
  while (start <= end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++;
    end--;
  }
  return arr;
}

rotatingArrays([1,2,3,4,5,6,7],3);
