const cinemaName = "Kino 10X";
const movieTitle = "Space Crystal";
const hallNumber = 3;
const showTime = "19:30";

console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieTitle);
console.log("Hall: " + hallNumber);
console.log("Show Time: " + showTime);

const guestName = "Liza";
const seatRow = 5;
let seatNumber = 12;
let ticketPrice = 15;
let isVip = false;

console.log(`===== ${cinemaName} =====
Movie: ${movieTitle}
Hall: ${hallNumber} | ShowTime: ${showTime}
Guest: ${guestName}
Seat: Row ${seatRow} | seat ${seatNumber}
Price: $${ticketPrice}
VIP: ${isVip}
====================`);

//String, number, string, boolean
console.log(typeof movieTitle, typeof hallNumber, typeof showTime, typeof isVip);

//Your seat is : 13, friend's seat is : 12
let friendSeat = 13

let temp = seatNumber
seatNumber = friendSeat
friendSeat = temp;

console.log(`Your seat is : ${seatNumber}, friend's seat is : ${friendSeat}`);

//ცვლადების შეცვლა შეიძლება რადგან შექმნილია let-ით და არა const-ით
//after upgrade : Seat 13, price : 25 gel, VIP: true
isVIP = true;
ticketPrice = ticketPrice + 10;

console.log("--- after upgrade ---");
console.log(`===== ${cinemaName} =====
Movie: ${movieTitle}
Hall: ${hallNumber} | Time: ${showTime}
Guest: ${guestName}
Seat: Row ${seatRow} | seat ${seatNumber}
Price: $${ticketPrice} GEL
VIP: ${isVIP}
====================`);

