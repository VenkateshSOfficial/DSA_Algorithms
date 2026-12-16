class FindPeakElement{
    static int peak(int[] arr){
        if(arr.length==0){
            return -1;
        }
        int maxValue=arr[0];
        for(int i=1;i<arr.length;i++){
            if(arr[i]>maxValue){
                maxValue=arr[i];
            }
        }
        return maxValue;
    }
    public static void main(String[] args){
        int[] arr={1,2,1,3,5,6,4};
        int ans=peak(arr);
        System.out.println(ans);
    }
}