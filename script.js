let buttons = document.querySelectorAll('#button');   // use for selecting all buttons with id button
let output = document.querySelector('#placeholder');   // use for selecting output area with id placeholder here we use .getElementById also 
let ac = document.getElementById('ac');               // use for selecting only one button with id ac not use for multiple buttons
let all = document.getElementById('all');
let Displayed = "";                                 // use for storing value to be displayed in output area which we define as empty string for now

//button.addEventListener(onclick = function() { ,  here ther syntax was wrong 


buttons.forEach(buttons => {
  buttons.addEventListener('click', function() {    //is event listener that woks on click of button , creates a function
    let buttonValue = this.textContent.trim();  //use for getting value of button clicked
    Displayed += buttonValue;                  //appending the button value to displayed string
    output.value = Displayed;                  //updating the output area with the displayed string

  });
});
ac.addEventListener('click', function() {      // also a event listener that works on click of ac button , here ac is clear button which we define in 3rd line
    Displayed = "";
    output.value = Displayed;
}   );
all.addEventListener('click', function() {
    Displayed =eval(Displayed);
    output.value = Displayed;
}   );
// ...existing code...