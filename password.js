let passCharacters = ["A", "B", "C", "D", "E", "F", "G",
                      "H", "I", "J", "K", "L", "M", "N",
                      "O", "P", "Q", "R", "S", "T", "U",
                      "V", "W", "X", "Y", "Z","a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z","0", "1", "2", "3", "4", "5", "6", "7", "8", "9","!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "+", "-", "=", "[", "]", "{", "}", "|", ";", ":", "'", ",", ".", "/", "<", ">", "?", "`", "~"]

let password1 = document.getElementById("pass1")

let password2 = document.getElementById("pass2")


function generate() {

    let finalpass1 = "" //to store value of the math.random loop ; "" to make sure variable is empty every 

    let finalpass2 = "" //time the f(n) is run

    for (let i=0; i < 15; i++){
        let randomPass = passCharacters[Math.floor(Math.random() * passCharacters.length)]

        finalpass1 += randomPass // += to add on the alphanumerics
    }

    for (let i=0; i < 15; i++){
        let randomPass = passCharacters[Math.floor(Math.random() * passCharacters.length)]

        finalpass2  += randomPass
    }

    password1.textContent = finalpass1
 
    password2.textContent = finalpass2
    
}


