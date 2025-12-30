class Product {
    name: string
    price: number
    stock: number
    category: string

    constructor(name: string, price: number, stock: number, category: string) {
        this.name = name;
        this.price = price;
        this.stock = stock;
        this.category = category;
    }

    addStock(quantity: number) {
        if(quantity > 0) {
            this.stock += quantity;
        }
        else {
            console.log("Nieprawidłowa wartość")
        }
    }
    sellProduct(quantity: number): boolean {
        if(this.stock >= quantity) {
            this.stock -= quantity;
            return true;
        }
        else {
            return false;
        }
    }
    applyDiscount(percentage: number) {
        if(percentage > 0 && percentage < 100) {
            percentage /= 100;
            this.price -= this.price * percentage;
        }
        else {
            console.log("Nieprawidłowa wartość zniżki")
        }
    }
    getProductValue():number {
        return this.price * this.stock;
    }
}

let p1 = new Product("bochen chleba", 10, 1000, "pieczywo")

p1.addStock(10);
console.log(p1.sellProduct(100));
p1.applyDiscount(1);
console.log(p1.getProductValue());
