// 23. Tizimga kirgan foydalanuvchilar objectlarini WeakSet ga
// qo'shing va berilgan foydalanuvchi online yoki offline
// ekanligini aniqlang.


const user_1 = { ism: "Anvar" };
const user_2 = { ism: "Madina" };
const user_3 = { ism: "Sardor" };

const online_users = new WeakSet();

// Tizimga kirganlarni WeakSet ga qo'shamiz
online_users.add(user_1);
online_users.add(user_2);

// user_3 online ekanligini tekshiramiz
const is_online = online_users.has(user_3);

if (is_online) {
    console.log("Online");
} else {
    console.log("Offline");
}