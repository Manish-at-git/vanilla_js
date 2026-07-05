array1 = [1, 2, 3, 4, 5]
array2 = [3, 4, 5, 6, 8]
array3 = [5, 6, 7, 8, 9]

const filteredArray1 = array1.filter(value => array2.includes(value));
const filteredArray = filteredArray1.filter(value => array3.includes(value));

console.log(filteredArray)