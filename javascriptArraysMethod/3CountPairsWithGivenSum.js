const CountPairsWithGivenSum = (arr, sum) => {
    const integerCount = []
    let count = 0
    arr.map((item) => {
        arr.map((i) => {
            if(item + i === sum) {
                if(!integerCount.includes(i)) {
                    integerCount.push(i)
                    if(!(integerCount.includes(item) && integerCount.includes(i))) {
                        count = count + 1
                    }
                }
            }
        })
    })
    return count
}

console.log(CountPairsWithGivenSum([1, 5, 7, -1], 6))


//1, 5, 7, -1

// 1 => 1
// 1 => 5 true
// 1 => 7
// 1 => -1

// 5 => 1 true
// 5 => 5
// 5 => 7 
// 5 => -1

// 7 => 1
// 7 => 5
// 7 => 7 
// 7 => -1 true

// -1 => 1
// -1 => 5
// -1 => 7 true
// -1 => -1