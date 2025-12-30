class Car {
    brand: string
    model: string
    year: number
    mileage: number

    constructor(brand: string, model: string, year: number, mileage: number) {
        this.brand = brand
        this.model = model
        this.year = year
        this.mileage = mileage
    }

    displayInfo():string {
        return `${this.brand} ${this.model} (${this.year}) - Przebieg ${this.mileage}km `
    }
}

let car = new Car("bleble", "blabla", 2010, 2000000)
console.log(car.displayInfo())