// 8. Telefon raqamlari saqlangan Map berilgan. Berilgan raqam
// qaysi foydalanuvchiga tegishli ekanligini toping

const phones_book = new Map([
    ["Ali", "+998901234567"],
    ["Vali", "+998937654321"],
    ["Olim", "+998941112233"]
])

const target_number = "+998937654321"
console.log([...phones_book.entries()].find(el => el[1] == target_number)[0])