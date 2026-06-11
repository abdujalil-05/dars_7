// 16. Faqat bir marta uchraydigan elementlarni toping.
const arr = ['olma', 'anor', 'olma', 'behi', 'anor', 'olma', 'gilos', 'behi', 'shaftoli'];
const new_set = new Set(arr)
for (let item of new_set){
    const num = arr.filter(el => el === item).length
    num === 1 ? console.log(item) : NaN
}