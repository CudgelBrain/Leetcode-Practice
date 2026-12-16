const str = 'hello';

const lengthOfStrNoLibFunction = (str) =>{
  let i = 0;
  while(str[i] != undefined ){
      i++;
    }
      return i;
  }

console.log(lengthOfStrNoLibFunction(str))