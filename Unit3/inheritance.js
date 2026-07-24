
// Inheritance: ElectricCar inherits from Vehicle using extends.
// Constructor with super(): Calls parent constructor to set brand and speed.
// Method overriding: accelerate() in ElectricCar overrides the parent method but still calls 
// it using super.accelerate().
// New methods in child: charge() exists only in ElectricCar.
//super keyword is used to call parent class constructor.









// Parent class
class Vehicle {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    accelerate() {
        this.speed += 10;
        console.log(`${this.brand} is accelerating to ${this.speed} km/h`);
    }

    honk() {
        console.log(`${this.brand} honks: Beep beep!`);
    }
}

// Child class
class ElectricCar extends Vehicle {
    constructor(brand, speed, batteryLevel) {
        super(brand, speed); //  to call parent class constructor
        this.batteryLevel = batteryLevel;
    }

    accelerate() {
        super.accelerate(); // call parent method
        this.batteryLevel -= 5; // battery decreases when accelerating
        console.log(`${this.brand} battery level: ${this.batteryLevel}%`);
    }

    charge() {
        this.batteryLevel = 100;
        console.log(`${this.brand} is fully charged!`);
    }
}

// Using the classes
const tesla = new ElectricCar("Tesla", 50, 80);
tesla.accelerate();
// Tesla is accelerating to 60 km/h
// Tesla battery level: 75%
tesla.honk();    // Tesla honks: Beep beep!
tesla.charge();  // Tesla is fully charged!






class person {
    constructor (name)
    {
         this.species="homo sapiens";
         this.name=name;
    }
    eat(){
    console.log("person eat");}
    sleep(){
        console.log("person sleep");
    }}

class engineer extends person {
    constructor(name,branch){
        super(name);    //to invoke parent class constructor
        this.branch=branch;
    }
    work(){
        super.eat();
        console.log("solve problems,build something");
    }
}

class doctor extends person{
    work(){
        
        console.log("treat patients");
    }
    sleep(){
        console.log("dont sleep");
    }
}

let p1=new person();
let e1=new engineer("kriti","chemical");
let d1=new doctor();

