class Person {
    constructor(firstname, lastname, age) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }

    get fullName() {
        return `${this.firstname} ${this.lastname}`;
    }

    speak() {
        console.log(`Hello, my name is ${this.fullName} and I am ${this.age} years old.`);
    }
    
    static species() {
        return "Homo sapiens";
    }
}

const person1 = new Person("Alice", "Smith", 30);
console.log(person1); // Output: Person { firstname: 'Alice', lastname: 'Smith', age: 30 }

console.log(person1.firstname); // Output: Alice
console.log(person1.lastname);  // Output: Smith
console.log(person1.age);       // Output: 30

console.log(person1.fullName);  // Output: Alice Smith

person1.speak(); // Output: Hello, my name is Alice Smith and I am 30 years old.

console.log(Person.species()); // Output: Homo sapiens


class Animal {
    constructor(name){
        this.name = name
    }

    speak() {
        console.log(`${this.name} spoke!`)
    }

}


const animal = new Animal('Simba');

animal.speak(); // Output: Simba spoke!


class Dog extends Animal {
    constructor(name) {
        super(name);
    }
}

const dog = new Dog('Bob');
dog.speak();

