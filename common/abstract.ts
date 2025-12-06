abstract class Animal {
  abstract makeSound(): void;

  move(): void {
    console.log("Животное двигается...");
  }
}

class Cat extends Animal {
  makeSound() {
    console.log("Мяу!");
  }
}
