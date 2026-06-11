// 20. Product objectlari berilgan. Har bir mahsulot uchun
// chegirma foizini WeakMap da saqlang.

const p1 = { nom: "samsung" }
const p2 = { nom: "redmi" }
const p3 = { nom: "apple" }

const products_weak_map = new WeakMap()
products_weak_map.set(p1, 10)
products_weak_map.set(p2, 25)
products_weak_map.set(p3, 15)