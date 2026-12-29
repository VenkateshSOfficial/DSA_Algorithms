function subArray(nums: number[], k: number): number {
    let count = 0;
    let prefixSum = 0;
    const map = new Map<number, number>();
    map.set(0, 1);

    for (const num of nums) {
        prefixSum += num;
        const diff = prefixSum - k;

        // Each previous occurrence gives a different starting position.
        if (map.has(diff)) {
            count += map.get(diff)!;
        }

        map.set(prefixSum, (map.get(prefixSum) || 0) + 1);
    }

    return count;
}

console.log(subArray([1, 2, 3], 3));
