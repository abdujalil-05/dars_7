// 22. Foydalanuvchi objectlari va ularning reytinglari berilgan.
// Eng yuqori reytingli foydalanuvchini aniqlang.

const user_1 = { ism: "Anvar" };
const user_2 = { ism: "Madina" };
const user_3 = { ism: "Sardor" };

const users = [user_1, user_2, user_3];

const ratings = new WeakMap();
ratings.set(user_1, 4.2);
ratings.set(user_2, 4.9);
ratings.set(user_3, 4.5);

let max_rating = 0;
let max_user = "";

for (let user of users) {
    const user_rating = ratings.get(user);

    if (user_rating > max_rating) {
        max_rating = user_rating;
        max_user = user.ism;
    }
}

console.log(max_user)