function taggedFunc(strings, ...values) {
  console.log(strings);
  console.log(values);
}

const name = "John";
const age = 25;

const result = taggedFunc`Привет, ${name}, тебе ${age} лет.`;
const result2 = taggedFunc`${name}${age}`;
