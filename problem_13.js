// 13. Berilgan array ichida takrorlangan elementlar mavjud yoki
// mavjud emasligini aniqlang.

const arr = [1,2,3,4,5,6,12,2,1,4,3]
new Set(arr).size != arr.length ? console.log("takrorlangan elementlar mavjud") : console.log("takrorlangan elementlar mavjud emas")