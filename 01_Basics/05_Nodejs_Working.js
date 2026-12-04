const fs = require('fs'); // built-in file-system module ko file handling ke liye import karta hai

// Sync Call / Blocking Call: // synchronous operation ka section batata hai
console.log('\n....... Sync Call / Blocing Call .......') // sync example ka heading terminal par dikhata hai
console.log('1'); // sync example ka pehla number dikhata hai

const result = fs.readFileSync('./04_contacts.txt','utf-8') // file ko poora padhne tak execution ko rokta hai aur text UTF-8 mein return karta hai
console.log(result); // file ka read kiya hua content terminal par dikhata hai

console.log('2'); // sync example ka doosra number dikhata hai

// ASync Call / Non-Blocking Call: // asynchronous operation ka section batata hai
console.log('\n....... ASync Call / Non-Blocing Call .......') // async example ka heading terminal par dikhata hai
console.log('1'); // async example ka pehla number dikhata hai

fs.readFile('./04_contacts.txt','utf-8', (err, result) => { // file ko background mein read karta hai aur baad mein callback chalata hai
    if(err) { // agar file reading mein koi error aaye
        console.log('Error: ', err); // error ki tafseel terminal par dikhata hai
    }
    else { // agar reading successful ho
       console.log(result); // read ki gayi file ka content terminal par dikhata hai
    }
})

console.log('2'); // file read ke mukammal hone ka intezar kiye baghair agla line chalata hai