let array = [1, 2, 3, 4 ,3]

const occurrences = array.reduce(function (acc, curr) {
    console.log(acc, curr)
    return acc[curr] ? ++acc[curr] : acc[curr] = 1, acc
  }, {});

const finalArray = Object.entries(occurrences).filter((item) => item[1] !== 1).map((item) => +item[0])

// console.log(...finalArray)