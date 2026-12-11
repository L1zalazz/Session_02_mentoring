const discount = 5;
//typerror - const ეწერა let მაგივრად
let price = 25;
price = price - discount;
//სინტაქსერორი - აკდა `
console.log(`Final price: ${price} GEL`);
//template literal შეცდომა, უნდა ყოფილიყო ჩასმული `-ში და არა ბრჭყალებში
console.log(`Discount: ${discount} GEL`);
let seat = 7;
//სიტყვა seat უკვე იყო დადეკლარებული, მეორედ მისი თავიდან დეკლარირება შეუძლებელია
seat = 8;
//პროგრამამ თვითონ შემომთავაზა პირველი ასო დამეპატარავებინა სიტყვაში Seat (მიზეზი არ ვიცი tbh)
console.log(seat); 


