// 21. WeakMap ichida saqlangan ma'lumotlardan foydalanib
// eng katta chegirmaga ega mahsulotni toping.


const p1 = { nom: "samsung" }
const p2 = { nom: "redmi" }
const p3 = { nom: "apple" }


const products_weak_map = new WeakMap()
products_weak_map.set(p1, 10)
products_weak_map.set(p2, 25)
products_weak_map.set(p3, 15)

const products = [p1, p2, p3] 

let max_chegirma = 0
let product_name = null

for (let product of products) {
    if (products_weak_map.get(product) > max_chegirma) {
        max_chegirma = products_weak_map.get(product)
        product_name = product.nom
    }
}

console.log(product_name)