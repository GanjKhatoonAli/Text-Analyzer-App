  email.addEventListener("input",function(){
         let value = document.getElementById("email").value;
    let see = value.length;
     
        let win = ["A","E","I","O","U","a","e","i","o","u"]
        let count = 0;
        for (let i = 0; i < value.length; i++) {
           if (win.includes(value[i])) {
             count++;
           }
            
        }
    document.getElementById("result").style.display = "block";
       document.getElementById("result").innerHTML = 
  "The phrase contains " + see + " characters and " + count + " vowels.";

    });