function outer() {
  let a = 0;

  console.log("A"); // 1
  const clos = inner(a); // 2
  console.log("B"); // 3

  const b = clos();
}

function inner(a) {
  const b = 10;

  console.log("X"); // 4
  deeper(b + a * 10); // 5
  console.log("Y"); // 6

  function closure() {
    return b;
  }

  return closure;
}

function deeper(b) {
  console.log("Z"); // 7

  return b + 100;
}

debugger;
outer();
