function add(a, b) { // add function do parameters ki values ko jama karta hai
    return a + b // do numbers ka result caller ko wapas bhejta hai
}

function sub(a, b) { // sub function do parameters ki values ka farq nikalta hai
    return a - b // pehle number se doosre number ko minus karta hai
}

module.exports = { // module ki exported values ko doosri files ke liye available karta hai
    add, // add function ko export karta hai
    sub // sub function ko export karta hai
}