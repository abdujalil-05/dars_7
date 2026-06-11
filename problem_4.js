// Sonlar arrayi berilgan. Har bir sonning kvadratini Map ichida
// saqlang.
// Misol:
// 2 => 4
// 3 => 9
// 4 => 16

const nums = [2,3,4,5,6]
const nums_map = new Map()
for (num of nums){
    nums_map.set(num, num**2)
}
console.log(nums_map)