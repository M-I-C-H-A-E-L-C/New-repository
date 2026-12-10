let x = [1, 4, 6, 3, 9];
let y = [1, 5 ,6, 3, 0, 4];
let z = [];
z = [...x];

function WithoutDupe(x, y){
    for (let i = 0; i <= y.length; i++){
        if (z.includes(y[i]) === false){
            z.push(y[i])
        }
    }
};
WithoutDupe(x, y);
console.log(z);