
const display = document.getElementById("display");

function addToDisplay(input){
    display.value += input;
}
function clearScreen(){
    display.value ="";
}
function result(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}