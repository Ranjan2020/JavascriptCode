let num=[[1,2,3],
         [10,20,30],
         [100,200,300]
];

// console.log(num[0][0]);
// console.log(num[1][1]);
// console.log(num[2][2]);

// for(let i=0;i<=num.length-1;i++){
//   for(let j=0;j<num[i].length;j++){
//     console.log(num[i][j]);
//   }
// }

for(let i=0;i<=num.length-1;i++){
  for(let j=0;j<num[i].length;j++){
    process.stdout.write(`${num[i][j]} `)
  }
  process.stdout.write('\n');
}
