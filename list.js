const inputBox = document.getElementById("To-do");
const listCont = document.getElementById("list-cont");

function addTask(){
    if(inputBox.value === ''){
        alert("You Must Write Something !"); 
    }
    else{

        let li = document.createElement("li"); 
        li.innerHTML = inputBox.value;
        listCont.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value= "";
    savedata ();

  
    } 
     listCont.addEventListener("click" , function(e){
        if (e.target.tagName === "LI"){
            e.target.classList.toggle("checked");
            savedata();
        }
        else if(e.target.tagName === "SPAN"){
            e.target.parentElement.remove();
            savedata();
        }

},false);

function savedata(){
    localStorage.setItem("data" , listCont.innerHTML);
}

function showTask(){
    listCont.innerHTML = localStorage.getItem("data")
}
showTask();