let allapot = false;
function gomb(){
    
    if (allapot==false) {
        document.getElementById("szoveg").innerHTML = "Na, mi van? Mit kattintgatsz itt?";
        document.getElementById("gomb").innerHTML = "Kattintottál";
        allapot = true;
    } else {
        document.getElementById("szoveg").innerHTML = "Helló, nyomd meg a gombot!"
        document.getElementById("gomb").innerHTML = "Ide kattints";
        allapot = false
    }
}