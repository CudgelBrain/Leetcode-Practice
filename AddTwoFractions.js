// Number-based approach
const AddingTwoFractions = (n1,d1,n2,d2) =>{
    let numerator = (n1*d2)+(n2*d1);
    let denominator = (d1*d2);
    console.log(numerator,'/',denominator)
}   

AddingTwoFractions(1, 2, 1, 3);

// strings-based approach

// const a = "5/2";
// const b = "8/5";

// const AddingTwoFractions = (a,b) =>{
//   let aa = a.toString();
//   let bb = b.toString();
//    aa = (aa.split("/"));
//    bb = (bb.split("/"));
//   let nume = (Number(aa[0])*Number(bb[1]))+(Number(bb[0])*Number(aa[1]))
//   let deno = (Number(aa[1])*Number(bb[1]));
//   console.log(nume,'/',deno)
// }

// AddingTwoFractions(a,b)