for(let i=1; i <= 5; i++){
    console.log(i)
}

let num: string[] = ["One", "Two", "Three"];

// console.log(num[0])
// console.log(num[1])
// console.log(num[2])

// for(let i = 0; i < num.length;i++ ){

//     console.log(num[i])
// }

for(let n of num){
    console.log(n)
}


// for(let i=0; i<=3; i++){
//     for(let j=0; j<3; j++){
//         console.log(i,j);
//     }
// }


for(let i = 0;i <=3; i++){
    if(i == 2){
        console.log("number reached")
        // break
        continue;
    }
    console.log(i)
}




