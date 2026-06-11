// 18. Kitob objectlari berilgan. Har bir kitob uchun
// o'qilgan/o'qilmagan holatini WeakMap da saqlang.

const book_1 = {name: "o'tgan kunlar"}
const book_2 = {name: "sariq devni minib"}

const books = new WeakMap()
books.set(book_1, true)
console.log(books)
books.set(book_2, false)
// console.log(books.get(book_1))
// console.log(books.get(book_2))