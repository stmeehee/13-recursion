// Using iteration, write a function fibs which takes a number and returns an array containing
// that many numbers from the Fibonacci sequence. Using an example input of 8, this function should 
// return the array [0, 1, 1, 2, 3, 5, 8, 13].
// Now write another function fibsRec which solves the same problem recursively.

export function fibsRecursive(n) {

    const arr = []
    fibsHelper(arr, n)
    arr.pop()
    return arr

    function fibsHelper(fibsArr, n) {
        let res = 0
        if (n < 2) {      
            if (fibsArr.length < 2) {
                if (fibsArr.length === 0) {
                    fibsArr.push(0) 
                }
                else {
                    fibsArr.push(1)
                }
            }            
            return n
        }
        let n_1 = fibsHelper(fibsArr, n -1) 
        let n_2 = fibsHelper(fibsArr, n-2)
        res = n_2 + n_1 
        // f(2); n_1 == 1, n_2 == 0; res == 1; 
        // n == 2 at f(2); f(2) is pos. of result in list
        const idx = n
        const fibNotFound = (fibsArr[idx] == undefined )
        if (fibNotFound) {
            fibsArr[idx] = res
        }
        return res
    }
}

console.log(fibsRecursive(2)) // 3

    //             3
    //     2(>1)   +    1(>1)
    // 1(>1)  +  0(>0)   

                        //             4
                        //       3(2)      2(1)
                        //     2     1   1    0
                        // 1     0   