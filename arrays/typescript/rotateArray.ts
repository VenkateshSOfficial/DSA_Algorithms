function rotate(arr: number[], k: number) {
    console.log(`Array before rotating : ${arr}`);
    k %= arr.length;
    reverse(arr, 0, arr.length - 1);
    reverse(arr, 0, k - 1);
    reverse(arr, k, arr.length - 1);
    console.log(`Array after rotating : ${arr}`);
}

function reverse(arr: number[], start: number, end: number): number[] | number {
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
let vals: number[] = [1, 2, 3, 4, 5, 6, 7]
rotate(vals, 3);
