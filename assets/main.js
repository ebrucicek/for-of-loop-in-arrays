//Kullanıcıdan Alınan Verileri Yazdırma ( for of ile )

let cities = [];

let number = Number(prompt("Kaç adet şehir girmek istiyorsunuz?"));
let question;
for (let i = 0; i < number; i++) {
  question = prompt(`${i+1}. şehir ismini giriniz.`);

  cities.push(question);
}

for (let city of cities) {
  console.log(city);
}

//------------------------------------------------

//Kullanıcı Seçimine Göre Filtreleme (for of ile)

let array = [];

let number = Number(prompt("Kaç adet sayı girmek istiyorsunuz?"));
let newNumber;

for (let i = 0; i < number; i++) {
  newNumber = prompt(`${i + 1}. sayıyı giriniz.`);

  array.push(newNumber);
}

let question = prompt("Pozitif mi negatif mi?");

for (newNumber of array) {
  if (newNumber > 0 && question === "pozitif") {
    console.log(newNumber);
  } else if (newNumber < 0 && question === "negatif") {
    console.log(newNumber);
  }

}



