
let x;

// //---------------------------------------------- q1

function q1(){
let sv1 = document.querySelector('input[name="color"]:checked')?.value
if(sv1 === 'Gray'){
    x =  1;
    }
}

//---------------------------------------------- q2

function q2(){
let sv2 = document.querySelector('input[name="num"]:checked')?.value
if(sv2 === '3'){
    x = x + 1;
    }
}
//---------------------------------------------- q3

function q3(){
let sv3 = document.querySelector('input[name="TorF"]:checked')?.value
if(sv3 === 'True'){
    x = x + 1;
    }
}

// //---------------------------------------------- q4

function q4(){
let a4 = document.querySelector(".a4")?.value;
if (a4 === "67"){
    x = x + 1;
    }
}

// //---------------------------------------------- q5

function q5(){
let a5 = document.querySelector(".a5")?.value;
if (a5 === "no"){
    x = x + 1;
    } 
}

// //---------------------------------------------- q6

function q6(){
    let a6 = document.querySelector(".a6").value.toLowerCase();
    if (a6 === "#009600"){
        x = x + 1;
        }
    }


// //---------------------------------------------- q7

function q7(){
    let a71 = document.querySelector(".a71").value;
    let a72 = document.querySelector(".a72").value;
    let a73 = document.querySelector(".a73").value;
    if (a71 === "sandwich" && a72 === "chips" && a73 === "dr pepper"){
        x = x + 1;
    }
}


//---------------------------------------------- submit

let fs = document.querySelector(".finalscore");  
let fbtn = document.querySelector(".finalbtn");
fbtn.addEventListener("click", function () {
    q1();
    q2();
    q3();
    q4();
    q5();
    q6();
    q7();
        fs.innerHTML = `You got a ${x}/7.`;
});

