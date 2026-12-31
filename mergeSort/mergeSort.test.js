import {mergeSort} from "./mergeSort.js"
import {describe,test,expect} from "@jest/globals"

describe("testing 1 testCase for mergeSort", () => {
    test("test1", () => {
        const testCase1 = [3, 2, 1, 13, 8, 5, 0, 1]
        const testCase1Expected = [0,1,1,2,3,5,8,13]
        const result = mergeSort(testCase1)
        expect(result).toStrictEqual(testCase1Expected)
    })
})