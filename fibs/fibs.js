// Using iteration, write a function fibs which takes a number and returns an array containing 
// that many numbers from the Fibonacci sequence. Using an example input of 8, this function should 
// return the array [0, 1, 1, 2, 3, 5, 8, 13].

export function fibs(n) {
    let fibArr = []
    let curr = 0
    let prev = 0
    for (let i = 0; i < n; i ++) {
        if (fibArr.length < 2) {
            fibArr.push(i) // [0,1]
        }
        else {
            curr = fibArr[fibArr.length-1]
            prev = fibArr[fibArr.length-2]
            fibArr.push(prev + curr)            
        }
    }
    return fibArr
}

// console.log(fibs(5)) // 8