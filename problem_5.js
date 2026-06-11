// 5. Foydalanuvchilar ro'yxati berilgan. Login nomlarini kalit,
// yoshlarini qiymat sifatida Map ga joylashtiring.

const users = [
    { login: "anvar_99", age: 27},
    { login: "malika_dev", age: 22},
    { login: "shaxzod_01", age: 19},
    { login: "nodira_r", age: 25}
]

const users_map = new Map()
for (item of users){
    users_map.set(item['login'], item['age'])
}
console.log(users_map)