import {fibs} from "./fibs.js"
import {fibsRecursive} from "./fibsRecursive.js"
import {describe, test, expect} from "@jest/globals"

describe("testing iterative & recursive fibonacchi", () => {
    const testCase = 8
    const target = [0, 1, 1, 2, 3, 5, 8, 13]
    test("testing iterative version til sequence of 8", () => {
        const actualIter = fibs(testCase)
        expect(actualIter).toStrictEqual(target)
    })
    test("testing recursive version til sequence of 8", () => {
        const actualRec = fibsRecursive(testCase)
        expect(actualRec).toStrictEqual(target)
    })    
})