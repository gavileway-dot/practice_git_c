const path = require('path');
// 2. Importing a third-party module
const colors = require('colors');
// 3. Importing a custom module
const greetings = require('./greetings');


// Using the local (built-in) module
console.log(colors.blue('Current file:', 
path.basename(__filename)));
// Using the third-party module
console.log(colors.green('This text is green!'));
// Using the custom module
const name = 'John';
console.log(colors.yellow(greetings.sayHello(name)));
console.log(colors.red(greetings.sayGoodbye(name)));

const crypto = require('crypto');

const hash = crypto
    .createHash('sha256')
    .update('password')
    .digest('hex');

console.log(hash);

