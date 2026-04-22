/*
1.
Call a normal function before its declaration
Output should come properly
*/
nickName(); //(it gives an output successfully becaz the entire function is kept in the memory)
function nickName() {
    console.log("chintu");
}

/*
2.
console.log(a) before var a = 10
It should print undefined
*/
console.log(a);//(gives as undefined becaz var is hoisted but initialized as undefined)
var a = 10;

/*
3.
Inside a function, log a var variable before assigning value
Then assign value and log again
*/
function aFunc() {
    var b = "";
    console.log(b); // gives error value is not initialised
    b = "hello"
    console.log(b); // works properly becaz value is initialised
}
aFunc();

/*
4.
console.log(x) before let x = 5
*/
console.log(x); //(gives a reference error becaz declaration is hoisted at the top but initialization is not done)
let x = 5; //(gives a reference error becaz declaration is hoisted at the top but initialization is done afterwards)

/*
5.
console.log(y) before const y = 100
*/
console.log(y); //(gives a reference error becaz declaration is hoisted at the top but initialization is not done)
const y = 100; //(gives a reference error becaz declaration is hoisted at the top but initialization is done afterwards)

/*
6.
Call an arrow function before declaration
*/
sayHi(); // (hence it is arrow function it says as not initiated error becaz the function is stored in a variable) 
const sayHi = () => {
  console.log("Hi");
}