let son = prompt("Sonni kiriting.") 
if (son < 0) {console.log(" Bu raqam manfiy");

}else (son > 1) ;{console.log(  "Bu son musbat");
}


let juftToq = prompt("Sonni kiriting.")
if (juftToq % 2 == 0) {
  console.log("Bu son juft");
  
}else{
  console.log("Bu son  toq");
  
}

let rate = prompt("Ballni kiriting.")
if (rate > 90) {console.log("A'lo");
} else if (rate = 80-89) {console.log("Yaxshi");
}
else if (rate = 70-79) {console.log("Qoniqarli");
} else if(rate = 0-69) {console.log("Qoniqarsiz");
}


let discount = prompt("Narxni kiriting.")
if (discount > 90) {console.log("Siz uchun 10% chegirma!");
}else if (discount == 50-89) {console.log("Siz uchun 5% chegirma!");
}else if  (discount ) {console.log("Siz uchun chegirma yo'q!");
  
}


let login = prompt("Login") 
let password = prompt("Password")
if(login = "admin" + password == 1234) {console.log("Xush kelibsiz!");
}else {console.log("Login va parol xato!");
}

let weather = prompt("Haroratni kiriting.")
if (weather < 0) {console.log("Muzlik");
}else if (weather = 1-30) {console.log("Yoqimli harorat");
}else if (weather > 31) {console.log("Juda issiq");
}


let time = prompt("Soatni kiriting.")
if (time = 6-12) {console.log("Ertalab");
} else if (time = 13-18) {console.log("Kunduzi");
} else if (time = 18-24) {console.log("Kechasi");
}


let month = prompt("Oy mavsumini kiriting.")
if (month === 12, 1, 2) {console.log("Qish");
} else if (month === 3, 4, 5) {console.log("Bahor");
} else if (month === 6, 7, 8) {console.log("yoz");
} else if (month === 9, 10, 11) {console.log("Kuz");
}