



// 1 == 0 + 1   
// 2 == 1 + 1   
// 3 == 2 + 1   
// 4 == 3 + 1   
// 6 == 4 + 1   

// let arr = [1,2,3]

// const funcArr = (arr) => {
//     arr.map((item, index) => {
//         if(item === 2) return item
//     })
// }

// console.log(funcArr(arr))




// function processArray(array) {
//     return array.findIndex((item) => {
//       if (item % 2 === 0) {
//         return item; // Double the value if it's even
//       }
//     });
//   }
    
//   console.log("Original Array:", [1, 2, 3, 4, 5]);
//   console.log("Modified Array:", processArray([1, 2, 3, 4, 5]));


///////////////////////////////////////

// let array = [1, 2, 4, 6, 3, 7, 8]
let array = [1, 2, 3, 5]
//1 2 3 4 ? 6 7 8

const findMissingNum = (arr) => {
    return array.sort().findIndex((item, index) => item !== (index + 1))
}

console.log(findMissingNum(array) + 1)