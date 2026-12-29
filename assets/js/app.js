// let arr = [["Ankit", "Riya", "Sumit"],["Suraj", "Rishu", "Raman"]]
// // console.log(arr)
// // for(i=0; i<arr.length; i++){
// //     for(j=0; j<arr[i].length; j++){
// //         console.log(`your value ${[i]}${[j]} is ${arr[i][j]}`)
// //     }
// // }

// for(let arro of arr){
//     for(let hero of arro){
//         console.log(hero)
//     }
// }

// let num = Math.random(0)
// num=num*11
// num=Math.floor(num)
// // num=num+1
// console.log(num)

// link = document.querySelectorAll("a");
// // for(let i=0; i<link.length; i++){
// //     link[i].style.color="green"
// // }
// for(links of link){
//     links.style.color="yellow"
// }
let btn = document.querySelector("button");
btn.addEventListener("click", function(event){
    console.log("button is Clicked")
    console.log(event);
})
let inp = document.querySelector("input");
inp.addEventListener("keydown", ()=>{
    console.log("KEy was Press")
})
inp.addEventListener("keyup", (event)=>{
    console.log("Key Up was Press")
    console.log(event.key);
    console.log(event.keyCode);

})