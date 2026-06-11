// Ikki array berilgan. Ularning umumiy elementlarini Set
// yordamida toping.

const arr_1 = [1,2,3,4,5,6,12,2,1,4,3]
const arr_2 = [3,2,324,23,4,234,2,1,12]
const nums_1 = new Set(arr_1)
const nums_2 = new Set(arr_2)
for (let num of nums_1){
    nums_2.has(num) ? console.log(num) : NaN
}