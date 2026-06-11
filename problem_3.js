// 3. Matndagi har bir harf necha marta qatnashganini Map
// yordamida hisoblang.

const text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry"
const letters = new Map()
for(letter of text){
    if (letter == " ") continue
    if (!letters.has(letter.toLowerCase())){
        letters.set(letter.toLowerCase(), 1)
    } else {
        letters.set(letter.toLowerCase(), letters.get(letter) + 1)
    }
}
console.log(letters)