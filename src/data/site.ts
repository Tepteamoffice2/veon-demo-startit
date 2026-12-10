// All facts below come from veon/client.json (company.products_services, business_model, contacts, socials, facts W-F007–W-F010).
// Nothing here is invented: no counts of years, graduates or percentages (R-007, client_decision).

export interface Program {
  id: string;
  name: string;
  /** short label for the bar on the age map */
  bar: string;
  /** age range for the map, inclusive */
  from: number;
  to: number;
  ages: string;
  duration: string;
  price: string;
  /** main long programme (2 years) — heavier row and thicker bar */
  major: boolean;
  format?: string;
  interview?: boolean;
  note?: string;
}

export const programs: Program[] = [
  {
    id: "tsikava", name: "Цікава інформатика", bar: "Цікава інформатика", from: 8, to: 10,
    ages: "8–9 років", duration: "14 місяців", price: "від 2 800 грн/міс", major: false,
    note: "Для 9–10 років є група на 7 місяців — від 2 900 грн/міс.",
  },
  {
    id: "bazova", name: "Базова комп'ютерна підготовка", bar: "Базова", from: 10, to: 11,
    ages: "10–11 років", duration: "2 роки", price: "від 3 400 грн/міс", major: true,
  },
  {
    id: "smart", name: "Смарт-курс «Як стати айтівцем»", bar: "Смарт-курс", from: 10, to: 14,
    ages: "10–14 років", duration: "10 місяців", price: "від 2 400 грн/міс", major: false,
    format: "Очно у Львові або онлайн",
  },
  {
    id: "foto", name: "Школа Фото-Фан", bar: "Фото-Фан", from: 10, to: 16,
    ages: "10–16 років", duration: "6 місяців", price: "2 790 грн/міс", major: false,
  },
  {
    id: "kompleksna", name: "Комплексна комп'ютерна підготовка", bar: "Комплексна", from: 12, to: 14,
    ages: "12–14 років", duration: "2 роки", price: "від 3 400 грн/міс", major: true,
  },
  {
    id: "pohlyblena", name: "Поглиблена підготовка з програмування: інтернет речей та ШІ", bar: "Поглиблена: IoT та ШІ", from: 12, to: 15,
    ages: "12–15 років", duration: "2 роки", price: "від 3 510 грн/міс", major: true,
  },
  {
    id: "spetsializovana", name: "Спеціалізована комп'ютерна підготовка", bar: "Спеціалізована", from: 12, to: 14,
    ages: "12–14 років", duration: "2 роки", price: "3 510 грн/міс", major: true, interview: true,
  },
  {
    id: "web", name: "Веб-розробка та просування сайтів", bar: "Веб-розробка", from: 14, to: 17,
    ages: "14–17 років", duration: "10 місяців", price: "4 270 грн/міс", major: false, interview: true,
  },
  {
    id: "design", name: "Професійна дизайн-підготовка", bar: "Дизайн", from: 14, to: 17,
    ages: "14–17 років", duration: "10 місяців", price: "4 270 грн/міс", major: false, interview: true,
  },
  {
    id: "iot", name: "Розробка програмного забезпечення. IoT", bar: "ПЗ. IoT", from: 15, to: 17,
    ages: "15–17 років", duration: "10 місяців", price: "4 270 грн/міс", major: false, interview: true,
  },
];

export interface Level {
  id: string;
  label: string;
  /** span on the 8–17 ruler, inclusive */
  from: number;
  to: number;
  /** what is studied at this level, for the ruler and the stairs */
  lead: string;
  programs: string[];
}

export const levels: Level[] = [
  { id: "8-9", label: "8–9", from: 8, to: 9, lead: "Цікава інформатика", programs: ["tsikava"] },
  { id: "10-11", label: "10–11", from: 10, to: 11, lead: "Базова підготовка", programs: ["bazova", "smart", "foto"] },
  { id: "12-14", label: "12–14", from: 12, to: 14, lead: "Комплексна, поглиблена, спеціалізована", programs: ["kompleksna", "pohlyblena", "spetsializovana", "smart"] },
  { id: "15-17", label: "15–17", from: 15, to: 17, lead: "Веб, дизайн, програмне забезпечення", programs: ["web", "design", "iot"] },
];

export const AGES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

export const contacts = {
  phone1: { href: "tel:+380676764705", label: "067 676 47 05", full: "+38 067 676 47 05" },
  phone2: { href: "tel:+380953096884", label: "095 309 68 84", full: "+38 095 309 68 84" },
  email: { href: "mailto:academy@startit.lviv.ua", label: "academy@startit.lviv.ua" },
  viber: "viber://chat?number=%2B380676764705",
  telegram: "https://t.me/startitLviv",
  address: "м. Львів, вул. Федьковича, 60А, БЦ «Технопарк»",
  hours: "Оформлення документів щодня 9:00–18:00",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C+%D0%B2%D1%83%D0%BB.+%D0%A4%D0%B5%D0%B4%D1%8C%D0%BA%D0%BE%D0%B2%D0%B8%D1%87%D0%B0%2C+60%D0%90",
  legal: "ТОВ «Львівська Академія СТАРТ- ІТ», ЄДРПОУ 42504404",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/lviv_start_it/" },
  { name: "Facebook", href: "https://www.facebook.com/startit.lviv/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCLt5AUL8WuloG2k7w55HuWA" },
  { name: "TikTok", href: "https://www.tiktok.com/@start_it_lviv" },
  { name: "Telegram", href: "https://t.me/startitLviv" },
];

export const partners = [
  "ELEKS", "SoftServe", "EPAM", "GlobalLogic", "Limpidarmor", "SPYSERPIT",
  "Light Lines Media Group", "IVVYISOFT", "SEO-FIX", "Innocode", "WEB BUSINESS EFFECT",
];

export const studios = [
  "Програмування і робототехніка",
  "Веб-студія",
  "Студія дизайну",
  "Ігрова студія",
  "Тренінгова студія",
];

export interface Format { name: string; ages: string; duration: string; price: string; detail: string; }

export const formats: Format[] = [
  {
    name: "Міні-курси", ages: "Для школярів", duration: "3 місяці",
    price: "очно 2 870 грн/міс, онлайн 2 220 грн/міс",
    detail: "Базова дизайн-підготовка, 3D-моделювання в Blender, розробка сайтів з ШІ. Курс «ШІ у практиці графічного дизайнера» — 1 980 грн/міс.",
  },
  {
    name: "Літні IT-табори", ages: "8–11 і 12–16 років", duration: "Зміна 2 тижні",
    price: "6 600 грн за зміну",
    detail: "Пн–пт, 10:00–15:00. Денні табори у Львові та онлайн-табори.",
  },
  {
    name: "Смарт-курс «Як стати айтівцем»", ages: "10–14 років", duration: "10 місяців",
    price: "від 2 400 грн/міс",
    detail: "Очно у Львові або онлайн.",
  },
  {
    name: "Школа Фото-Фан", ages: "10–16 років", duration: "6 місяців",
    price: "2 790 грн/міс",
    detail: "",
  },
  {
    name: "Майстер-класи та фестиваль", ages: "Для школярів", duration: "Разові події",
    price: "безкоштовно",
    detail: "Безкоштовні майстер-класи, воркшопи і міський комп'ютерний фестиваль школярів.",
  },
];

export interface Faq { q: string; a: string; }

export const faq: Faq[] = [
  {
    q: "Чи можна спершу спробувати?",
    a: "Так. Перше, пробне заняття безкоштовне. Зателефонуйте або напишіть у Viber чи Telegram, скажіть вік дитини — підберемо групу і час.",
  },
  {
    q: "Чи є навчання онлайн?",
    a: "Так. Смарт-курс «Як стати айтівцем» проходить очно у Львові або онлайн, міні-курси онлайн коштують 2 220 грн/міс, влітку є онлайн-табори. Чи йде онлайн конкретна дворічна програма — уточніть телефоном.",
  },
  {
    q: "Як проходить вступ за співбесідою?",
    a: "На Спеціалізовану підготовку, Веб-розробку, Професійну дизайн-підготовку і Розробку ПЗ. IoT вступають за співбесідою. Як вона проходить і як підготуватися — розкажемо телефоном.",
  },
  {
    q: "Чи можна платити частинами?",
    a: "Так, оплату можна розділити на 2–6 платежів.",
  },
  {
    q: "Чи зміниться ціна протягом року?",
    a: "Ні. Ціна фіксована на перший навчальний рік.",
  },
  {
    q: "Які є знижки?",
    a: "10% на другу дитину, 600 грн за кожного учня, якого ви порадили, і сертифікат на 1 000 грн випускникам на наступний рівень.",
  },
  {
    q: "Де проходять заняття і коли можна оформити документи?",
    a: "У Львові, на вул. Федьковича, 60А, у БЦ «Технопарк». Документи оформлюємо щодня з 9:00 до 18:00.",
  },
];
