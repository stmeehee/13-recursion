export function mergeSort(arr) {
    // divide arr until it only has 1 elem, 
    // then pass that to merge() to get marged+sorted array and return that
    if (arr.length < 2) {
        return arr
    }
    const midIdx = Math.floor(arr.length/2)
    const leftArr = arr.slice(0, midIdx)
    const rightArr = arr.slice(midIdx)

    const leftSide = mergeSort(leftArr)
    const rightSide = mergeSort(rightArr)

    // console.log(leftArr, rightArr)
    return merge(leftSide, rightSide)
    
} 

function merge(leftArr, rightArr) {
    let i = 0
    let j = 0
    const sortedArr = []

    while (i < leftArr.length && j < rightArr.length) {
        let left = leftArr[i]
        let right = rightArr[j]
        if (left < right) {
            sortedArr.push(left)
            i += 1
        }
        else {
            sortedArr.push(right)
            j += 1
        }
    }

    // merge leftovers
    if (i >= leftArr.length) {
        const leftoverRightArr = rightArr.slice(j)
        sortedArr.push(... leftoverRightArr)
    }
    else {
        const leftoverLeftArr = leftArr.slice(i)
        sortedArr.push(... leftoverLeftArr)
    }
    return sortedArr
}

// const res = mergeSort([4,3,2,1])
// console.log(res)


// const res = mergeSort([3, 2, 1, 13, 8, 5, 0, 1])
// console.log(res)

        //         4,3,2,1
        // 4,3[3,4]     2,1[1,2]
        // 4     3      2     1

        // 1,2[1,2]