


function DecToBinary(dec){
    let Binary = [];
    if (dec === 0){
        Binary.push(0);
    }
    while (dec > 0){
        let num = dec % 2;
        Binary.unshift(num);
        dec = Math.floor(dec / 2);
    }
    return Binary.join('');
}

const result = DecToBinary(32);
console.log(result);    