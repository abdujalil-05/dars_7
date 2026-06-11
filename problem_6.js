// Ikki ta Map berilgan. Umumiy kalitlarni toping.

const items_1 = [['olma', 20], ['anor', 10], ['behi', 200], ['gilos', 500],]
const items_2 = [['olma', 20], ['nok', 10], ['tarvuz', 200], ['gilos', 500],]
const map_1 = new Map(items_1)
const map_2 = new Map(items_2)
for (let item of map_1.keys()){
    [...map_2.keys()].includes(item) ? console.log(item) : NaN
}