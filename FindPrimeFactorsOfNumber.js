//Original version

// const primeFactors = (num, factors) => {
//   for(let i = 2; i <= num; i++){
//     while(num % i == 0){
//       factors.push(i);
//       num = num / i;
//     }
//   }
//   console.log(factors);
// }

// primeFactors(1200, []);

//Optimized version

const primeFactors = (num) => {
  let factors = [];

  for(let i = 2; i * i <= num; i++){
    while(num % i === 0){
      factors.push(i);
      num = num / i;
    }
  }

  if(num > 1){
    factors.push(num);
  }

  console.log(factors);
}

primeFactors(100);