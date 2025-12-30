class Employee {
    firstName: string
    lastName: string
    position: string
    contractType: "full-time" | "part-time" | "contract"
    hourlyRate: number
    hoursWorked: number

    constructor(firstName: string, lastName: string, position: string, contractType: "full-time" | "part-time" | "contract", hourlyRate: number, hoursWorked: number) {
        this.firstName = firstName
        this.lastName = lastName
        this.position = position
        this.contractType = contractType
        if(hourlyRate > 0){
            this.hourlyRate = hourlyRate
        }
        else {
            throw new Error("Nieprawidłowa stawka godzinowa")
        }
        if(hoursWorked >= 0){
            this.hoursWorked = hoursWorked
        }
        else {
            throw new Error("Godziny pracy nie mogą być ujemne")
        }
    }

    calculateSalary(): number {
        if(this.contractType == "full-time") {
            return this.hourlyRate * this.hoursWorked + this.hourlyRate * this.hoursWorked * 0.2
        }
        else if(this.contractType == "part-time") {
            return this.hourlyRate * this.hoursWorked
        }
        else {
            return this.hourlyRate * this.hoursWorked - this.hourlyRate * this.hoursWorked * 0.1
        }
    }
    addWorkedHours(hours: number) {
        if(hours > 0) {
            this.hoursWorked += hours
        }
        else {
            throw new Error("Godziny pracy nie mogą być ujemne ani zero")
        }
    }
    getFullName(): string {
        return `${this.firstName} ${this.lastName}`
    }
    promoteEmployee(newPosition: string, newHourlyRate: number) {
        if(newPosition != this.position) {
            this.position = newPosition
        }
        else {
            throw new Error("Nowa pozycja nie może być taka sama")
        }

        if(newHourlyRate > 0) {
            this.hourlyRate = newHourlyRate
        }
        else {
            throw new Error("Stawka godzinowa nie może być ujemna")
        }
    }
    generateEmployeeSummary(): string {
        return `${this.firstName} ${this.lastName} ${this.position} ${this.contractType} Wynagrodzenie: ${this.calculateSalary()}`;
    }
}

let e1 = new Employee("Marek", "Szpara", "szef", "full-time", 30, 0)

console.log(e1.getFullName())
e1.addWorkedHours(150)
e1.promoteEmployee("szef szefów", 67)
console.log(e1.generateEmployeeSummary())