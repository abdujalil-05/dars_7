// 15. Array ichidagi eng ko'p takrorlangan elementni toping
// (Set va boshqa metodlardan foydalanib).

const arr = ['olma', 'anor', 'olma', 'behi', 'anor', 'olma', 'gilos'];
const new_set = new Set(arr)
let max_num = 0
let name = ""
for (let item of new_set){
    const max = arr.filter(el => el === item).length
    if (max > max_num){
        max_num = max
        name = item
    }
}
console.log(name)
