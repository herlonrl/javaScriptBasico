for (let index = 0; index <= 10; index++) {
    console.log(index);
}

const cars = ['BMW', 'Mercedes', 'Audi', 'Ferrari', 'Lamborghini'];

for (let i = 0; i < cars.length; i++) {
    console.log(cars[i]);
}

for (let car of cars) {
    console.log(car);
}

cars.forEach((car, index) => {
    console.log(`${index}: ${car}`);
});

let i1 = 0;

while (i1 < 3) {
    console.log(i1);
    i1++;
}

let i2 = 0;

do {
    console.log(i2);
    i2++;
} while (i2 < 5);

const person = {
    name: 'John',
    age: 30,
    city: 'New York'
};

for (let key in person) {
    console.log(`${key}: ${person[key]}`);
}

// Loop aninhado
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`i: ${i}, j: ${j}`);
    }
}


