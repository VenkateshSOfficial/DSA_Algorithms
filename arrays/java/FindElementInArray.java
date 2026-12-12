class FindElementInArray{
    static int findElement(int[] arr, int value){
        if(arr.length<=0){
            return -2;
        }
        for(int i=0;i<arr.length;i++){
            if(arr[i]==value){
                return arr[i];
            }
        }
        return -1;
    }
    public static void main(String[] args){
        int[] arr={3,9,6,0,88,21};
        int answer=findElement(arr,1);
        System.out.println(answer);
    }
}