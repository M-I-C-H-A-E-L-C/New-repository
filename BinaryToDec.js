
function binaryToDec(binary) {
    let DecResult = 0;
    for(let i = 0; i <= binary.length; i++){
        if (binary[binary.length - i -1] === "1"){
            let x = 2 ** i;
            result += x;
        }    
    }
    return DecResult;
}

console.log(binaryToDec("100101010101010111101111"));

function DecToBinary(dec){
    let BinResult = 0;
}