// 1. Talabalarning ismi va ballari berilgan. Map yordamida eng
// yuqori ball olgan talabani toping.

const items = [['abdujalil', 60], ['parviz', 90], ['aziz', 95], ['ayyubxon', 89], ['erkin', 88]]
const new_map = new Map(items)
const person = {'name': '', 'score': 0}
for([key, val] of items){
    if (person.score < val){
        person.name = key
        person.score = val
    }
}
console.log(person.name)


