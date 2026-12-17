/* 5. NOT HESAPLAMA */
function hesapla() {
  var v = document.getElementById("vize").value;
  var f = document.getElementById("final").value;
  var sonuc = document.getElementById("sonuc");

  if (v == "" || f == "") {
    sonuc.innerHTML = "Lütfen iki notu da girin.";
    sonuc.style.color = "red";
    return;
  }

  // Number() unutma: yoksa "40" + "60" = "4060"
  var ortalama = Number(v) * 0.4 + Number(f) * 0.6;

  if (ortalama >= 50) {
    sonuc.innerHTML = "Ortalama: " + ortalama + " - GEÇTİ";
    sonuc.style.color = "green";
  } else {
    sonuc.innerHTML = "Ortalama: " + ortalama + " - KALDI";
    sonuc.style.color = "red";
  }
}

/* TABLO YAP: diziler fonksiyonun DIŞINDA */
var adlar = [];
var puanlar = [];

function ekle() {
  var ad = document.getElementById("ad").value;
  var puan = document.getElementById("puan").value;

  if (ad == "" || puan == "") {
    alert("Ad ve puan boş olamaz.");
    return;
  }

  adlar.push(ad);
  puanlar.push(Number(puan));

  var tablo = "<tr><th>Sıra</th><th>Ad</th><th>Puan</th></tr>";
  var toplam = 0;

  for (var i = 0; i < adlar.length; i++) {
    tablo += "<tr><td>" + (i + 1) + "</td><td>" + adlar[i] + "</td><td>" + puanlar[i] + "</td></tr>";
    toplam += puanlar[i];
  }

  document.getElementById("liste").innerHTML = tablo;
  document.getElementById("sinifort").innerHTML = "Sınıf ortalaması: " + (toplam / adlar.length).toFixed(2);

  // kutuları temizle
  document.getElementById("ad").value = "";
  document.getElementById("puan").value = "";
}
