export const MONTHS = [
  { id: 0, title: "Январь", shortTitle: "Янв", daysNumber: 31 },
  { id: 1, title: "Февраль", shortTitle: "Фев", daysNumber: 28 },
  { id: 2, title: "Март", shortTitle: "Мар", daysNumber: 31 },
  { id: 3, title: "Апрель", shortTitle: "Апр", daysNumber: 30 },
  { id: 4, title: "Май", shortTitle: "Май", daysNumber: 31 },
  { id: 5, title: "Июнь", shortTitle: "Июн", daysNumber: 30 },
  { id: 6, title: "Июль", shortTitle: "Июл", daysNumber: 31 },
  { id: 7, title: "Август", shortTitle: "Авг", daysNumber: 31 },
  { id: 8, title: "Сентябрь", shortTitle: "Сен", daysNumber: 30 },
  { id: 9, title: "Октябрь", shortTitle: "Окт", daysNumber: 31 },
  { id: 10, title: "Ноябрь", shortTitle: "Ноя", daysNumber: 30 },
  { id: 11, title: "Декабрь", shortTitle: "Дек", daysNumber: 31 },
];

export const YEARS = Array.from({ length: 2046 - 2026 + 1 }, (_, i) => 2026 + i)