// 2. Mahsulot nomi va narxi saqlangan Map berilgan. Narxi 100
// dan katta mahsulotlarni ajratib oling.
const items = [['olma', 20], ['anor', 10], ['behi', 200], ['gilos', 500],]
const map = new Map(items)
for([key, val] of map){
    val > 100 ? console.log(key) : NaN
}