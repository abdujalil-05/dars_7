// 19. Employee objectlari berilgan. Har biri uchun maxfiy ID ni
// WeakMap yordamida saqlang.

const p1 = { id: 1, nom: "Noutbuk" }
const p2 = { id: 2, nom: "Smartfon" }
const p3 = { id: 3, nom: "Quloqchin" }

const new_weak_map = new WeakMap()
new_weak_map.set(p1, 10) 
new_weak_map.set(p2, 25) 
new_weak_map.set(p3, 15) 