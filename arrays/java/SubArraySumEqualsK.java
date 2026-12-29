import java.util.HashMap;
import java.util.Map;

class SubArraySumequalsK{
    public static int subArray(int [] nums,int k){
        int n=nums.length;
        int count=0;
        int prefixSum=0;
        Map<Integer,Integer> map=new HashMap<>();
        map.put(0,1);
        for(int i=0;i<n;i++){
            prefixSum=prefixSum+nums[i];
            int diff=prefixSum-k;
            if(map.containsKey(diff)){
                count=count+map.get(diff);
            }
            map.put(prefixSum,map.getOrDefault(prefixSum,0)+1);

        }
        return count;
    }
    public static void main(String[] args){
        int[] arr={1,2,3};
        System.out.println(subArray(arr,3));
    }
}