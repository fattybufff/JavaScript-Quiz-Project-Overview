
let x = 0;

// //---------------------------------------------- q1

function q1(){

   
let sv1 = document.querySelector('input[name="color3"]:checked')?.value
if(sv1 === 'Gray'){
    x =  1;
    }

}

//how do i make it so when the answer is wrong it wont give a point?

// how do i make it so only one button can be clicked at a time?

//---------------------------------------------- q2

function q2(){
let sv2 = document.querySelector('input[name="num3"]:checked')?.value
if(sv2 === '3'){
    x = x + 1;
    }
}

//how do i make it so when the answer is wrong it wont give a point?

// how do i make it so only one button can be clicked at a time?

//---------------------------------------------- q3

function q3(){
let sv3 = document.querySelector('input[name="agree"]:checked')?.value
if(sv3 === 'True'){
    x = x + 1;
    }
}

//how do i make it so when the answer is wrong it wont give a point?

// how do i make it so only one button can be clicked at a time?
// //---------------------------------------------- q4

function q4(){
let a4 = 67;
if (a4 === 67){
    x = x + 1;
    }
}

//how do i make it so when the answer is wrong it wont give a point?

// //---------------------------------------------- q5

function q5(){
let a5 = ".no";
if (a5 === "no"){
    x = x + 1;
    } 
}

//how do i make it so when the answer is wrong it wont give a point?

// //---------------------------------------------- q6

// let q6 = document.querySelector("q6");


// //---------------------------------------------- q7

// let q7 = document.querySelector("q7");
// let a71 = document.querySelector(".a71").value;
// let a72 = document.querySelector(".a72").value;
// let a73 = document.querySelector(".a73").value;

//---------------------------------------------- submit

let fs = document.querySelector(".finalscore");  
let fbtn = document.querySelector(".finalbtn");
fbtn.addEventListener("click", function () {
    q1();
    q2();
    q3();
    q4();
    q5();
    // q6();
    // q7();
        fs.innerHTML = `You got a ${x}/7.`;
});

