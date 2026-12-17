//Best Approach
const AddTwoFractions = (fraction1, fraction2) =>{
    const [num1,den1] = fraction1.split('/').map(Number);
    const [num2,den2] = fraction2.split('/').map(Number);

    const numerator = num1*den2 + den1*num2
    const denominator = den1*den2;

    const gcd = (a,b) => (b===0 ? a : gcd(b,a%b))
    const divisor = gcd(numerator,denominator)

    const simplifiedNum = numerator / divisor;
    const simplifiedDen = denominator / divisor;
    
    if(simplifiedDen == 1){
        return simplifiedNum;
    }else{
        return `${simplifiedNum}/${simplifiedDen}`
    }    
}

console.log(addFractions("1/5", "3/5"));   // "4/5"
console.log(addFractions("9/10", "1/6"));  // "16/15"
console.log(addFractions("1/2", "1/2"));   // "1"
console.log(addFractions("2/2", "2/2"));   // "2"

// Number-based approach
// const AddingTwoFractions = (n1,d1,n2,d2) =>{
//     let numerator = (n1*d2)+(n2*d1);
//     let denominator = (d1*d2);
//     console.log(numerator,'/',denominator)
// }   

// AddingTwoFractions(1, 2, 1, 3);

// strings-based approach

// const a = "5/2";
// const b = "8/5";

// const AddingTwoFractions = (a,b) =>{
//    let aa = (a.split("/"));
//    let bb = (b.split("/"));
//   let nume = (Number(aa[0])*Number(bb[1]))+(Number(bb[0])*Number(aa[1]))
//   let deno = (Number(aa[1])*Number(bb[1]));
//   console.log(nume,'/',deno)
// }

// AddingTwoFractions(a,b)