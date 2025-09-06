function capitalize(string){
    for(let i = 0; i < string.length;i++){
        if (/^[a-z]$/i.test(string[i])) {   // add `i` flag to catch both lower/upper
            return string.slice(0, i) + string[i].toUpperCase() + string.slice(i + 1);
        }
    }
    return null;
}

function reverseString(string){
    let newString = ""
    if(typeof string === "string"){
        for(let i = string.length - 1; i >= 0 ; i--){
            newString = newString + string[i]
        }
    }
    return newString;
}

function calcAdd(num1, num2){
    return (num1 + num2);
}

function calcSub(num1, num2){
    return (num1 - num2);
}

function calcDiv(num1, num2){
    return (num1 / num2);
}

function calcMult(num1, num2){
    return (num1 * num2);
}

function caesarCipher(str, shiftAmount){
      return str.split('').map(char => {
            if (char >= 'a' && char <= 'z') {
                const charCode = char.charCodeAt(0);
                const shiftedCode = ((charCode - 'a'.charCodeAt(0) + shiftAmount) % 26) + 'a'.charCodeAt(0);
                return String.fromCharCode(shiftedCode);
            } else if (char >= 'A' && char <= 'Z') {
                const charCode = char.charCodeAt(0);
                const shiftedCode = ((charCode - 'A'.charCodeAt(0) + shiftAmount) % 26) + 'A'.charCodeAt(0);
                return String.fromCharCode(shiftedCode);
            }
            return char; // Return non-alphabetic characters as is
        }).join('');
}

function analyzeArray(array){
    let min = null;
    let max = null;
    let average = null;
    let length = array.length;
    for(let i = 0; i < array.length; i++){
        if(min == null){
            min = array[i];
        }else if( array[i] < min){
            min = array[i];
        }

        if(max == null){
            max = array[i];
        }else if( array[i] > max){
            max = array[i];
        }

        if(average == null){
            average = array[i];
        }else{
            average += array[i];
        }
    }
    return { average: (average/length), min: min, max: max, length: length};
}


module.exports = { capitalize, reverseString, calcAdd, calcSub, calcDiv, calcMult, caesarCipher, analyzeArray};