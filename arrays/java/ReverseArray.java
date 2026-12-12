import java.util.Arrays;

class ReverseArray{
    static int[] reversed(int[] arr,int start,int end){
       System.out.println("Array before reversing : " + Arrays.toString(arr));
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
        int[] arr={1,2,3,4,5};
        reversed(arr,0,arr.length-1);
        System.out.println("Array after reversing : " + Arrays.toString(arr));
    }
}