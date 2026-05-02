
let arr = ["a", "b", "c"];
let result = "";

for (let i = 0; i < arr.length; i++) {
    result += arr[i];

    if (i !== arr.length - 1) {
        result += ",";
    }
}

console.log(result);
