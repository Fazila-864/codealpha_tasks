console.log('hello world');

let string = "";
let input = document.getElementById("inputBox");
let btns = document.querySelectorAll("button");

Array.from(btns).forEach((btn)=>{
    btn.addEventListener('click', (e)=>{
        if(e.target.innerHTML == "="){
            try{
            string = eval(string);
            input.value = string;
            }
            catch(err){
                input.value = "ERROR";
                string = "";
            }

        }
        else if(e.target.innerHTML == "AC"){
            string = "";
            input.value = string;
        }
          else if(e.target.innerHTML == "DEL"){
            string = string.substring( 0 ,string.length - 1);
            input.value = string;
        }
        else{
        console.log(e.target)
        string = string + e.target.innerHTML;
        input.value = string;
        }
    })
})

document.addEventListener('keydown',function(e){
    let key = e.key;

    if(!isNaN(key)){
        string += key;
        input.value = string;
    }
    else if(key === '+' || key === '-' || key === '*' || key === "/" || key === "."){
        string +=key;
        input.value = string;
    }
    else if(key === "Enter"){
        try{
            string = eval(string);
            input.value = string;
        }
        catch(err){
            string = "ERROR"
            input.value = string;
        }
    }
    else if(key === "Backspace"){
        string = string.substring( 0 , string.length - 1);
        input.value = string;
    }
    else if(key === "Escape"){
        string = "";
        input.value = string;
    }
})
