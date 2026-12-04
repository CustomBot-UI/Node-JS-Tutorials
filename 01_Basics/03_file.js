// Node.js mein files handle karne ke liye built-in 'fs' module ki zaroorat hoti hai

// Sync aur Async ka farq: // dono function types ko mukhtalif cheezen batata hai
// Sync function ek value return karta hai jo variable mein store ho sakti hai // sync result ko data ke tor par foran milta hai
// Async function seedha value return nahi karta aur callback se answer deta hai // async result callback function ke andar milta hai

const fs = require('fs') // built-in file-system module ko import karta hai

// ----------------- Creating a File ----------------- // file banane wala section
// console.log('----------------- Creating a File ----------------- ') // creating-file section ki heading dikhata hai
// Sync Call: // file ko bina wait ke sync tareeqay se create karta hai
// fs.writeFileSync('./test.txt', 'Hi there') // test.txt banata aur usmein 'Hi there' likhta hai

// Async Call: // file ko background mein async tareeqay se create karta hai
// fs.writeFile('./test.txt', 'Hi there..... Async', (err) => {}) // async text likhta aur error ko callback mein receive karta hai

// ----------------- Reading a File ----------------- // file padhne wala section
// console.log('\n----------------- Reading a File -----------------') // reading-file section ki heading dikhata hai
// Sync Call: // file ko sync tareeqay se read karta hai
// const result = fs.readFileSync('./04_contacts.txt','utf-8') // contacts file ko UTF-8 text ke tor par read karta hai
// console.log(result); // file ka content terminal par dikhata hai

// Async Call: // file ko async tareeqay se read karta hai
// fs.readFile('./04_contacts.txt','utf-8', (err, result) => { // contacts file ko read karke result callback mein deta hai
//     if(err) { // agar reading mein koi error aaye
//         console.log('Error: ', err); // error ki tafseel terminal par dikhata hai
//     }
//     else { // agar file bilkul theek read ho
//        console.log('\n', result); // read ki hui file ka content terminal par dikhata hai
//     }
// })

// ----------------- Append in a File ----------------- // file ke end mein text jorne wala section
// console.log('\n----------------- Append in a File -----------------') // append section ki heading dikhata hai
// fs.appendFileSync('./test.txt', `${Date.now()} Hey There\n`) // existing file ke end mein timestamp aur text sync jorta hai

// ----------------- Copy a File ----------------- // file copy karne wala section
// console.log('\n----------------- Copy a File -----------------') // copy section ki heading dikhata hai
// fs.cpSync('./test.txt', './05_copy.txt') // test.txt ki copy 05_copy.txt mein banata hai

// ----------------- Delete a File ----------------- // file delete karne wala section
// console.log('\n----------------- Delete a File -----------------') // delete section ki heading dikhata hai
// fs.unlinkSync('./05_copy.txt') // 05_copy.txt ko sync tareeqay se delete karta hai

// ----------------- Stats of a File ----------------- // file ki maloomat dekhne wala section
// console.log('\n----------------- Stats of a File -----------------') // stats section ki heading dikhata hai
// console.log('Whole Stats:\n', fs.statSync('./test.txt')) // file ki size, dates aur permissions ki mukammal maloomat dikhata hai
// console.log('\nChk if it is a File:', fs.statSync('./test.txt').isFile()) // check karta hai ke diya gaya path ek file hai ya nahi
