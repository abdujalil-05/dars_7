// Map ichida eng ko'p takrorlangan qiymatni aniqlang.
const items_1 = [['olma', 20], ['anor', 10], ['behi', 200], ['olcha', 200], ['gilos', 500], ['shaftoli', 20], ['nok', 10], ['tarvuz', 200], ['mandarin', 500],]
const map = new Map(items_1)
const new_map = new Map()
for (let val of map.values()){
    if (!new_map.has(val)){
        new_map.set(val, 1)
    } else {
        new_map.set(val, new_map.get(val) + 1)
    }
}
console.log([...new_map.entries()].sort((a, b) => b[1] - a[1])[0][0])