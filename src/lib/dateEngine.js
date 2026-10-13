// Date Engine: 18-oktabr tekshiruvi (Oktyabr = 9-oy, 0-indexed)
const OYLAR = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

export function getDateState(now = new Date()) {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get("festive") === "1"; // test uchun: ?festive=1
  const isBirthday = forced || (now.getMonth() === 9 && now.getDate() === 18);

  let target = new Date(now.getFullYear(), 9, 18);
  if (now > new Date(now.getFullYear(), 9, 18, 23, 59, 59)) target = new Date(now.getFullYear() + 1, 9, 18);
  const daysLeft = Math.ceil((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);

  return {
    isBirthday,
    todayLabel: `${now.getDate()}-${OYLAR[now.getMonth()]}`,
    daysLeft,
  };
}
