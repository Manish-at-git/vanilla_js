let array = [10, 5, 9, 9, 3, 2, 6]

const findIndexElem = (array) => {
    let repeat = {}
    for (let i = 0; i < array.length - 1; i++) {
        if(repeat[array[i]]) return repeat[array[i]]
        else repeat[array[i]] = i
    }
}

console.log(findIndexElem(array))
