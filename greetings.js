// function sayHello(name) {
//   return `Hello, ${name}!`;
// }
// function sayGoodbye(name) {
//   return `Goodbye, ${name}!`;
// }
// module.exports = {
//   sayHello,
//   sayGoodbye
// }

// console.log(module.exports)

// const user = {
//   username: "tolu",
//   getUsername () {
//     return this.username;
//   }
// };
// console.log(user.getUsername());

// function createWallet(initialBalance = 0) {
//   let balance = initialBalance;
 
//   return {
//     credit(amount) {
//       if (amount <= 0) {
//         throw new Error("Credit amount must be greater than 0");
//       }

//       balance += amount;
//       return balance;
//     },

//     debit(amount) {
//       if (amount <= 0) {
//         throw new Error("Debit amount must be greater than 0");
//       }

//       if (amount > balance) {
//         throw new Error("Insufficient funds");
//       }

//       balance -= amount;
//       return balance;
//     },

//     getBalance() {
//       return balance;
//     }
//   };
// }

// console.log(createWallet().balance)

// class Subscription {
//   #active = false;

//   constructor(plan, pricePerMonth) {
//     this.plan = plan;
//     this.pricePerMonth = pricePerMonth;
//   }

//   activate() {
//     this.#active = true;
//   }

//   cancel() {
//     this.#active = false;
//   }

//   get monthlyCost() {
//     return this.#active ? this.pricePerMonth : 0;
//   }
// }

// const sub = new Subscription("premium", 20);

// console.log(sub.monthlyCost); 

// sub.activate();
// console.log(sub.monthlyCost); 
// sub.cancel();
// console.log(sub.monthlyCost);
// class Notification {
//   send() { return "Sending generic notification"; }
// }
// class EmailNotification extends Notification {
//   wow() { return "Sending email"; }
// }
// class SMSNotification extends Notification {
//   wow() { return "Sending SMS"; }
// }
// const alerts = [new EmailNotification(), new SMSNotification()];
// alerts.forEach(a => console.log(a.send()));


// const user = {
//   name: "Tolu",
//   age: 25
// };

// console.log(Object.keys(user));


// console.log(Object.values(user));


// console.log(Object.entries(user));

const readline = require("readline");
const path = require("path");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a file path: ", (filePath) => {
  const fileName = path.basename(filePath);
  console.log("Filename:", fileName);

  rl.close();
});
