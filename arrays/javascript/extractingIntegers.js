function extractingInts(str){
    let matches=str.match(/\d+/g);
    console.log(matches);
    return matches||[];
}

console.log(`Ans : ${extractingInts("aass23mvnv65mmccf78dhdh01")}`);