const translations = {
  uz: {
    home: "Bosh sahifa",
    finance: "Moliya",
    habits: "Odatlar",
    productivity: "Produktivlik",
    tasks: "Vazifalar",
    settings: "Sozlamalar",
    welcome: "Hayotingizni boshqaring",
    save: "Saqlash",
    add: "Qo‘shish",
    delete: "O‘chirish"
  },
  ru: {
    home: "Главная",
    finance: "Финансы",
    habits: "Привычки",
    productivity: "Продуктивность",
    tasks: "Задачи",
    settings: "Настройки",
    welcome: "Управляйте своей жизнью",
    save: "Сохранить",
    add: "Добавить",
    delete: "Удалить"
  },
  en: {
    home: "Home",
    finance: "Finance",
    habits: "Habits",
    productivity: "Productivity",
    tasks: "Tasks",
    settings: "Sozlamalar",
    welcome: "Manage your life",
    save: "Save",
    add: "Add",
    delete: "Delete"
  }
};

function translate(key) {
  const lang = localStorage.getItem("lp_language") || "uz";
  return translations[lang]?.[key] || translations.uz[key] || key;
}
