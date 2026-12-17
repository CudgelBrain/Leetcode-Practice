const a = [[1, 2], [3, 4]]
const b = [[5, 6], [7, 8]]

const AddMatrices = (a,b) =>{
   let ans = [];
   let flag = 0;
     for(let i = 0;i<a.length;i++){
       let row = []
        for(let j = 0;j<a[i].length;j++){
         flag = a[i][j] + b[i][j];
           row.push(flag)
        }
       ans.push(row)
     }
  console.log(ans)
} 

AddMatrices(a,b)

