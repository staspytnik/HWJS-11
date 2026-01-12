//! 1 Створіть об'єкт "bankAccount" з властивостями "ownerName", "accountNumber", "balance". Додайте до об'єкту метод "deposit", який дозволяє додавати гроші на рахунок, та метод "withdraw", який дозволяє знімати гроші з рахунку. Використайте cofirm() щоб поповнити рахунок або отримати готівку та prompt() щоб дізнатися сумму. Після проведення операції виводити повідомлення про залишок на рахунку.

const bankAccount = {
  ownerName: "Jhon",
  accountNumber: 32,
  balance: 12,

  deposit(quantity) {
    if (quantity > 0) {
      this.balance += quantity;
      console.log(
        `Рахунок поповнено на ${quantity}грн, баланс ${this.balance}грн`
      );
    } else {
      console.log(`Ви не можете поповнити на 0 гривень`);
    }
  },

  withdraw(quantity) {
    if (quantity > this.balance) {
      console.log(`Недостатньо коштів`);
    } else if (quantity > 0) {
      this.balance -= quantity;
      console.log(`Ви зняли ${quantity}грн, баланс ${this.balance}грн`);
    } else {
      console.log(`Сума має має бути більшою за 0 гривень`);
    }
  },
};

const isDeposit = confirm(
  "Натисніть OK, щоб поповнити рахунок. Натисніть Скасувати, щоб зняти готівку."
);

const quantity = Number(prompt("Введіть суму:"));

if (isDeposit) {
  bankAccount.deposit(quantity);
} else {
  bankAccount.withdraw(quantity);
}

//! 2 Створіть об'єкт "weather" з властивостями "temperature", "humidity", "windSpeed". Додайте до об'єкту метод, який повертає "true", якщо температура нижче 0 градусів Цельсія, та "false", якщо температура вище або рівна 0 градусів Цельсія. Температуру потрібно отримати з prompt(). Якщо метод повернув "true" вивести повідомлення “температура нижче 0 градусів Цельсія” і навпаки

const weather = {
  temperature: 0,
  humidity: 12,
  windSpeed: 12,

  isTemperature() {
    return this.temperature < 0;
  },
};

const yourTemperature = prompt("Введіть температуру");

weather.temperature = Number(yourTemperature);

if (weather.isTemperature()) {
  alert("температура нижче 0 градусів");
} else {
  alert("температура вище 0 градусів");
}

//! 3 Створіть об’єкт "user", який буде мати властивості "name", "email", "password". Додайте метод "login", який буде перевіряти правильність введеного email та password.

const user = {
  name: "Cholovichok",
  email: "ddhk32@gmail.com",
  password: "123456789_",

  login() {
    if (
      (this.email !== 0 && this.email.includes("@")) ||
      (this.password !== 0 &&
        this.password.length >= 6 &&
        this.password.includes("_"))
    ) {
      return `Email і password введено вірно`;
    } else {
      return `Email і password введено невірно`;
    }
  },
};

console.log(user.login());

//! 4 Створіть об'єкт "movie" з властивостями "title", "director", "year", "rating". Додайте до об'єкту метод, який повертає "true", якщо рейтинг фільму вище 8, та "false", якщо рейтинг фільму 8 або нижче. Вивести значення властивостей в консоль.

const movie = {
  title: "Shrek",
  director: "Andrew Adamson and Vicky Jenson",
  year: 2001,
  rating: 7.9,

  ratingRequest() {
    if (this.rating > 8) {
      return true;
    } else {
      return false;
    }
  },
};

console.log(movie.ratingRequest());
