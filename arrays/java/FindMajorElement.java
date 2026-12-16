class FindMajorElement{
    static int majorElement(int[] nums){
        int count=0;
        int majorElement=0;
        for(int num:nums){
            if(count==0){
                majorElement=num;
            }
            if(num==majorElement){
                count++;
            }else{
                count--;
            }
        }
        return majorElement;
    }
    public static void main(String[] args){
        int[] nums={3,2,3};
        System.out.println("Answer : " + majorElement(nums));
    }
}

/* 

let's have 2 variables
count and major
traverse alrong the array by each element
ex : [3,2,3]
count=0;
majorElement=3 (arr[0] element)
traversing to next element -> arr[1]=2
when count is 0 as per condition the major element should change to current element
now majorElement=2

traversing to next element -> arr[2]=3
count=1;  end of the loop
final ans =3;

*/