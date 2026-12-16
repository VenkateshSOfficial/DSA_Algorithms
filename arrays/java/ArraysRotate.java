/* 

189. Rotate Array
Hint
Given an integer array nums, rotate the array to the right by k steps, where k is non-negative.

Example 1:

Input: nums = [1,2,3,4,5,6,7], k = 3
Output: [5,6,7,1,2,3,4]
Explanation:
rotate 1 steps to the right: [7,1,2,3,4,5,6]
rotate 2 steps to the right: [6,7,1,2,3,4,5]
rotate 3 steps to the right: [5,6,7,1,2,3,4]
Example 2:

Input: nums = [-1,-100,3,99], k = 2
Output: [3,99,-1,-100]
Explanation: 
rotate 1 steps to the right: [99,-1,-100,3]
rotate 2 steps to the right: [3,99,-1,-100]

 */


import java.util.Arrays;

class ArraysRotate{

    /* 
        basic logic to obatin the output

        Step 1 : reverse the entire array.
        Step 2 : reverse the K indexes
        Step 3 : reverse the rest of the indexes starting from K
        
         */

    static void rotatedArray(int[] arr,int k){

          /* 
        Reason for providing the logic "k%=nums.length;"
        to prevent arrayIndexOutOfBoundException
        ex : 6%9 -> will return 6 only
             20%9 -> will return how much times 9 will fit in the loop of 20
                  -> 9+9 =18 will fit, 9 +9+9 =27 will not fit in 20 so rejected
                  -> 9+9=18 -> accepted, now 20-18=2 an the index value will be 2
         */
        
        System.out.println("Array before rotating : " + Arrays.toString(arr));
        k%=arr.length;
        reverse(arr,0,arr.length-1);
        reverse(arr,0,k-1);
        reverse(arr,k,arr.length-1);
        System.out.println("Array after rotating : " + Arrays.toString(arr));
    }
    static int[] reverse(int[] arr,int start,int end){
        while(start<=end){
        int temp=arr[start];
        arr[start]=arr[end];
        arr[end]=temp;
        start++;
        end--;
        }
        return arr;
    }
    public static void main(String[] args){
        int[] arr={1,2,3,4,5,6,7};
        rotatedArray(arr,3);
    }
}