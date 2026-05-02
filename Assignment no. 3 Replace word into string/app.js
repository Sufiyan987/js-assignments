let input = "My name is abdul basit. My abdul basit"

function changingText(text) {
    let target = "abdul basit"
    let result = ""

    for (let i = 0; i < text.length; i++) {
        if (text.slice(i, i + target.length) === target) {
            result += "sufiyan sohail"
            i = i + target.length - 1
        } 
        else {
            result += text[i]
        }
    }
    return result
}

console.log(changingText(input));