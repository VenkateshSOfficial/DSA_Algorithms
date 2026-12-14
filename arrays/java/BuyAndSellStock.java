import static java.lang.Math.min;

class BuyAndSellStock{
    static int findProfit(int[] arr){
        int minValueSoFar=arr[0];
        int profit=0;
        for(int i=0;i<arr.length;i++){
            minValueSoFar=Math.min(arr[i],minValueSoFar);
            profit=Math.max(profit,arr[i]-minValueSoFar);
        }
        return profit;
    }
    public static void main(){
        int[] arr={7,1,0,-3,5,3,6,4};
        System.out.println("The profit : " + findProfit(arr));
    }
}