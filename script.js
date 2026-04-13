/*

 <h1>Counter Game  : </h1>
  <h1 class="hero">0</h1>
  <button class="btn1">Add</button>
  <button class="btn2">Subtract</button>
  <input type="number" id="inputNumber" placeholder="Enter number" />
  <button class="btn3">Reset</button>

*/


//for input : 
const Mainheading = document.getElementById('inputNumber')

//main h1 
const heading = document.querySelector('.hero')
//first button
const button1= document.querySelector('.btn1')
//second button
const button2 = document.querySelector('.btn2')
const button3 = document.querySelector('.btn3')


button1.addEventListener('click', () => {
  const value1 = parseInt(Mainheading.value) || 0;
    let value = Number(heading.innerText)

  if (!isNaN(value1) && value1 !== 0) {
    value += value1;
  } else {
    value += 1;

  }
    heading.innerText = value;

})
button2.addEventListener('click', () => {
  const value1 = parseInt(Mainheading.value) || 0;
    let value = Number(heading.innerText)

  if (!isNaN(value1) && value1 !== 0) {
    value -= value1;
  } else {
    value -= 1;

  }
    heading.innerText = value;

})

button3.addEventListener('click', () => {
  let value1 = parseInt(Mainheading.value);
  value1 = 0;
  Mainheading.value = 0;
  heading.innerText = 0;
})
