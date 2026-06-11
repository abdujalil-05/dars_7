// 12. Matndagi noyob harflar sonini toping.
let text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry"
text = text.split(" ").join("").split("")
console.log(new Set(text).size)