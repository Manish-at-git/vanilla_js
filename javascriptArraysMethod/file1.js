// // 1 Find the minimum and maximum element in an array

// const getMinMax = (arr) => {
//     let minimum = Math.min(...arr)
//     let maximum = Math.max(...arr)
    
//     return [minimum, maximum]
// }

// let array = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// // console.log(...getMinMax(array))

// // 2 reverse an array

// // console.log(...array.reverse())

// let array2 = [-12, 11, -13, -5, 6, -7, 5, -3, -6]

// // console.log(...array2.sort())

// const occurrences = [5, 5, 5, 2, 2, 2, 2, 2, 9, 4].reduce(function (acc, curr) {
//     console.log(acc[curr], " ======= ", curr)
//     return acc[curr] ? ++acc[curr] : acc[curr] = 1, acc
//   }, {});
  
// //   console.log(occurrences)
// //   const map = arr.reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());


stringValue = "Find first non repeating element"

let updatedValue = stringValue.split(" ").map((item) => item[0].toUpperCase() + item.slice(1)).join("")
console.log(updatedValue)


