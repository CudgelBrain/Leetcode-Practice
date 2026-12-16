const sumOfNaturalNumbersUsingRecursion = (n,sum) => {
  if(n === 0){
    console.log(sum);
    return;
  }
  sum += n;
  sumOfNaturalNumbersUsingRecursion(n-1,sum)
}

sumOfNaturalNumbersUsingRecursion(5,0)

// Another method

// let sum = 0;
// const sumOfNaturalNumbersUsingRecursion = (n) => {
//   if(n === 0){
//     console.log(sum);
//     return;
//   }
//   sum += n;
//   sumOfNaturalNumbersUsingRecursion(n-1)
// }

// sumOfNaturalNumbersUsingRecursion(5)

