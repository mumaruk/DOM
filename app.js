const para = document.querySelector("#message")
para.innerHTML = "Welcome"

const name1= document.querySelector("#name")
const result1 = document.querySelector("#result")
function display(){
name1.value 
result1.innerHTML= name1.value
}
const body = document.querySelector("body")
function changecolor(color){

    body.style.backgroundColor = color
}

const heading = document.querySelector("#maintitle")

heading.style.color = "Red"

const result =document.querySelector("#num1")
const output = document.querySelector("#output")

function showparah(){
    console.log(result.value )

    output.innerHTML = result.value
}

const btn = document.querySelector("#submit-btn")
function click(){
    console.log(btn +"Button Clicked")
    
}

const first =document.querySelector("#first")
const second =document.querySelector("#second")

const sum= document.querySelector("#sum")

function result23(){
    first.value
    second.value
    let sum1= +first.value + +second.value
    sum.innerHTML = sum1
}

const desc =document.querySelector(".description")
desc.innerHTML = "Updated Successfully"

const box =document.querySelector("#box")
function boxchange(){
    box.style.backgroundColor = "green"
    box.style.width = "200px"
}

const email = document.querySelector("#email")
function emailprint(){
    console.log(email.value);
    
}

const image= document.querySelector("#profilephoto")
function changephoto(){
    image.src = "https://img.freepik.com/free-vector/woman-with-braided-hair-illustration_1308-174675.jpg?semt=ais_hybrid&w=740&q=80"
}
 const checkbox = document.querySelector("#agree");
  const result3 = document.querySelector("#result");
function checkAgreement() {
  if (checkbox.checked) {
    result3.innerHTML = "Agreed";
  } else {
    result3.innerHTML = "Not Agreed";
  }
}