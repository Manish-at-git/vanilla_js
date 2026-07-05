let array = [9, 9, 3, 2, 6, 6, 6]
let arr = []

const findIndexElem = (element, index) => {
    if(arr.includes(element)) arr.splice(arr.indexOf(element), 1)
    else arr.push(element)    
}

console.log(array.map(findIndexElem))
