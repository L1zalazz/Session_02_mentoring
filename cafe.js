//გვეუბნება, რომ კაფე ღიაა
console.log("Corner Cafe is open!");

const cafeName = "Corner Cafe";
const customer = "Nino";
const drink = "Latte";
let cupCount= 1;
let totalPrice = 6;
let isPaid = false;

console.log("Customer: " + customer);
console.log("Order: " + cupCount + " x " + drink);
console.log("Total: " + totalPrice + " GEL");
console.log("Paid: " + isPaid);

console.log(typeof customer, typeof cupCount, typeof isPaid);

console.log(`Customer: ${customer}`);
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

const orderLine = `Order: ${cupCount} x ${drink}`;

//ფასი გახდა 6ლ, რადგან ნინომ (მომხმარებელმა) დაამატა კიდევ ერთი ჭიქა სასმელი (ლატე)
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
//შეკვეთა გადახდილია
isPaid = true; 

const phoneNumber = "+ 995 566 88 99 00";
let tableNumber = 5;

//ტელეფონის ნომრის ველში ჩანაწერი უნდა გავაკეთოთ სტრინგად,რომ რიცხვები ჩანაწერის სახით უცვლელი დარჩეს, 
//ხოლო მაგიდის ნომერი ცვლადია, შესაბამისად ის ბრჭყალებს გარეშე უნდა ჩაიწეროს, რომ მისი შეცვლა შევძლოთ
console.log(typeof phoneNumber, typeof tableNumber);

