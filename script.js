function check(){
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;
    let msg = document.getElementById("msg");
    msg.innerHTML = "";
    if(name==""){
        msg.innerHTML = "name dite hobe";
    }
    else if(email == "" || email.indexOf("@") == -1 ){
        msg.innerHTML = "email vhul";
    }
    else if(pass.length<6){
        msg.innerHTML = "password 6 char lagbe!!";
    }
    else{
        msg.innerHTML = "Success!";
    }
}




