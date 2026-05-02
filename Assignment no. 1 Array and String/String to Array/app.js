
let str = "a,b,c";

let arr = [];
let result = "";

for (let i = 0; i < str.length; i++) {
    if (str[i] === ",") {
        arr.push(result);
        result = "";
    } else {
        result += str[i];
    }
}

// last part add karna zaroori hai
arr.push(result);

console.log(arr); 