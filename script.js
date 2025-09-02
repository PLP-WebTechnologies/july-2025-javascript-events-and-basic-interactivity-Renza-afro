//output
// Capture user input and display on console
        const ageString = prompt("Please enter your age:");
        const age = parseInt(ageString); // Convert string to integer
        //form validation
        const form = document.getElementById("myForm");
        const email = document.getElementById("email");
        const fname = document.getElementById("fname");
        const lname = document.getElementById("lname");
        const errorMessage = document.getElementById("errorMessage");

        // Make decision using if/else
        let message;
        if (isNaN(age) || age <= 0) {
            message = "Invalid age entered!";
        } else if (age >= 18) {
            message = "You are an adult!";
        } else {
            message = "You are a minor!";
        }

        // Output results to console
        console.log("Age Check Result:", message);

        // Display on the website
        document.getElementById("output").textContent = message;

        //text field validation
        form.onsubmit = function (e) {
          if (!email.value) {
          e.preventDefault(); // Prevent form submission
          errorMessage.textContent = "Email is required!";
        }
        if (!fname.value) {
            e.preventDefault();// Prevent form submission
            errorMessage.textContent = "Firstname is required!";
        }
        if (!lname.value) {
            e.preventDefault();// Prevent form submission
            errorMessage.textContent = "Lastname is required!";
        }
      };

      //form method validation length
      username.oninput = function () {
       if (username.value.length < 4) {
       username.setCustomValidity("Username must be at least four characters.");
      } else {
      username.setCustomValidity("");
      }
    };
// form button
function callMe(){
    if (condition) {
        
    }
        alert("Thank you for submitting your details!");
    
}
document.getElementById("myH2").textContent = "This is the personal information form of PLP student!";
// calculator
const outputDisplay = document.getElementById('outputDisplay');

// method to append to display
function appendTodisplay(input) {
    
    outputDisplay.value += input;
 
}

// method to clear 
function Clear(){
    outputDisplay.value = "";
}


//method to calculate/ equal
function equal(){
    try {
        outputDisplay.value = eval(outputDisplay.value);

    } catch (error) {
        outputDisplay.value = "Syntax Error";
    }
    
}
// for loop
let i;
for (let i = 0; i < 5; i++); {
  console.log('Hello! Am a PLP student now', i);
}
