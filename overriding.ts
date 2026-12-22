class Payment{
    pay(amount: number){
        console.log("processing payment")
    }
}

class UPI extends Payment{
    pay(amount: number): void {
        console.log("Paid" + amount + "through UPI")
    }
}

class CreditCard extends Payment{
    pay(amount: number): void {
        console.log("paid" + amount + "through Credit Card")
    }
}

let payment;

payment = new UPI();
payment.pay(1000)

payment = new CreditCard();
payment.pay(2000)




