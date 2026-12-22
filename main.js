console.log("Домашнє завдання 15");

/*
 * Завдання 1. Створити userObj з полями firstName, lastName та age.
 * Перевірка: console.log(userObj)
 */

const userObj = {
  firstName: "Іван",
  lastName: "Шевченко",
  age: 25,
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
};

console.log(userObj);
console.log(userObj.firstName);
console.log(userObj.lastName);
console.log(userObj.fullName());

/*
 * Завдання 2. defUpperStr(str) повертає рядок у верхньому регістрі.
 * Без аргументу повертається 'DEFAULT TEXT'. Не використовувати if.
 */

function defUpperStr(str) {
  return (str || "DEFAULT TEXT").toUpperCase();
}

console.log(defUpperStr("hello"));
console.log(defUpperStr());

/*
 * Завдання 3. evenFn(n) повертає парні числа 1..n через for.
 * Для від'ємного або нечислового n повертається [].
 * Очікувано: evenFn(10) → [2, 4, 6, 8, 10]
 */

function evenFn(n) {
  const arr = [];

  if (typeof n !== "number" || !Number.isFinite(n) || n < 1) {
    return arr;
  }

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      arr.push(i);
    }
  }
  return arr;
}

console.log(evenFn(10));
console.log(evenFn(15));
console.log(evenFn(-5));

function oddFn(n) {
  const arr = [];

  if (typeof n !== 'number' || !Number.isFinite(n) || n < 1) {
    return arr;
  }

  let i = 1;
  while (i <= n) {
    if (i % 2 !== 0) {
      arr.push(i);
    }
    i++;
  }

  return arr;
}

console.log(oddFn(10));
console.log(oddFn(15));
console.log(oddFn(-5));

/*
 * Завдання 4. weekFn(n) використовує switch для числових цілих днів 1..7.
 * Для дробу, рядка або числа поза межами повертається null.
 */

function weekFn(n) {
  switch (n) {
    case 1:
      return "Понеділок";
    case 2:
      return "Вівторок";
    case 3:
      return "Середа";
    case 4:
      return "Четвер";
    case 5:
      return "П'ятниця";
    case 6:
      return "Субота";
    case 7:
      return "Неділя";
    default:
      return null;
  }
}

console.log(weekFn(5));
console.log(weekFn('2'));
console.log(weekFn(9));

/*
 * Завдання 5. ageClassification(n) використовує читабельний if/else.
 * < 0 → null; 0..24 → 'Дитинство'; >24..44 → 'Молодість';
 * >44..65 → 'Зрілість'; >65..75 → 'Старість'; >75..90 → 'Довголіття';
 * >90..122 → 'Рекорд'; >122 → null.
 * Вкладені тернарні вирази не є вимогою.
 */

function ageClassification(n) {
  if (typeof n !== 'number' || !Number.isFinite(n) || n < 0 || n > 122) {
    return null;
  } else if (n >= 0 && n <= 24) {
    return 'Дитинство';
  } else if (n > 24 && n <= 44) {
    return 'Молодість';
  } else if (n > 44 && n <= 65) {
    return 'Зрілість';
  } else if (n > 65 && n <= 75) {
    return 'Старість';
  } else if (n > 75 && n <= 90) {
    return 'Довголіття';
  } else if (n > 90 && n <= 122) {
    return 'Рекорд';
  }
}

console.log(ageClassification(0));
console.log(ageClassification(444));

/*
 * Контрольні приклади. Кожна перевірка має надрукувати true:
 * ageClassification(0) === 'Дитинство'
 * ageClassification(24) === 'Дитинство'
 * ageClassification(24.01) === 'Молодість'
 * ageClassification(122) === 'Рекорд'
 * ageClassification(122.01) === null
 */

console.log(ageClassification(0) === 'Дитинство');     // true
console.log(ageClassification(24) === 'Дитинство');    // true
console.log(ageClassification(24.01) === 'Молодість'); // true
console.log(ageClassification(122) === 'Рекорд');      // true
console.log(ageClassification(122.01) === null);       // true

/*
 * Завдання 6. mainFunc(a, b, cb) перевіряє тип cb; якщо це не функція,
 * повертає false, інакше повертає cb(a, b). Додати cbRandom, cbPow, cbAdd.
 * Приклади: mainFunc(2, 5, cbPow) → 32; mainFunc(2, 5, cbAdd) → 7.
 */
function mainFunc(a, b, cb) {
  if (typeof cb !== 'function') {
    return false;
  }

  return cb(a, b);
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(num, pow) {
  return Math.pow(num, pow);
}

function cbAdd(a, b) {
  return a + b;
}

console.log(mainFunc(2, 5, cbRandom));
console.log(mainFunc(2, 5, cbPow));
console.log(mainFunc(2, 5, cbAdd));
console.log(mainFunc(2, 5, 'notFunc'));