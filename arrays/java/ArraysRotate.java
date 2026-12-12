import java.util.Arrays;

class ArraysRotate{
    static void rotatedArray(int[] arr,int k){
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