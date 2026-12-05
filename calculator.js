const display = document.getElementById("displayValue");

function appendToDisplay(input){

    if(display.value === "Error" || display.value === "Undefined"){
        display.value = "";
    }

    const valSize = display.value.length;
    const dval = display.value;
    const operators = ["+", "-", "*", "%", "/"];

    if(valSize == 0 && operators.includes(input)){
        return;
    }
    if(valSize > 0 && operators.includes(dval[valSize - 1]) && operators.includes(input)){

            display.value = dval.slice(0, -1) + input;
    }
    else{

        display.value += input;
    }
    
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
} 