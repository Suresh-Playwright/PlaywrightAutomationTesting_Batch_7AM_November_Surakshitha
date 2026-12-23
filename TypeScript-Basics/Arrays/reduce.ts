let numbers: number[] = [10, 20, 30, 40, 50]; 
 
let total = numbers.reduce((sum, num) => { 
 
    return sum + num; 
 
}, 0);
console.log(total)