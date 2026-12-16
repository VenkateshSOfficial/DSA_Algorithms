function extractInteger(str:string):number[]{
    let matches=str.match(/\d+/g);
    return matches?matches.map(Number):[];
}

console.log(`Extracted vals : ${extractInteger("hello23jdgh45mnb67")}`);

