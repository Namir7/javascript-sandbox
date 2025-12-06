const s = Symbol("hello");

const i_0 = Symbol.iterator;
const i_1 = Symbol.iterator;

/*
   Системные протоколы

   Итераторы
      - Symbol.iterator - итератор
      - Symbol.asyncIterator - для асинхронного итератора

   Работы с примитивами:
      - Symbol.toPrimitive - приведение к примитиву
      - Symbol.toStringTag - для Object.prototype.toString

   Работа со строками:
      - Symbol.match - для String.prototype.match
      - Symbol.search - для String.prototype.search
      - Symbol.replace - для String.prototype.replace
      - Symbol.split - для String.prototype.split

   Работа с коллекциями:
      - Symbol.hasInstance - для instanceof
      - Symbol.isConcatSpreadable - Array.prototype.concat

   Освобождение ресурсов:
      - Symbol.dispose - очистка ресурсов
      - Symbol.asyncDispose - очистка асинхронных ресурсов
   
*/

/*
   Глобальный реестр симовлов

   const globalSymbol = Symbol.for("token")

   Symbol.keyFor(globalSymbol) // "token"
*/

// console.log(Object.getOwnPropertyNames(Symbol));
console.log(i_0 === i_1);
