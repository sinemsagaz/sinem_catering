const fotograflar = [
    "fotoğraflar/yemek1.jpeg",
    "fotoğraflar/yemek2.jpg",
    "fotoğraflar/yemek3.jpg"
];

let aktifFoto = 0;

const slaytResmi = document.getElementById("slayt-resmi");

setInterval(function () {
    aktifFoto++;

    if (aktifFoto >= fotograflar.length) {
        aktifFoto = 0;
    }

    slaytResmi.style.opacity = 0;

    setTimeout(function () {
        slaytResmi.src = fotograflar[aktifFoto];
        slaytResmi.style.opacity = 1;
    }, 600);

}, 3000);
// HİZMETLERİMİZ FOTOĞRAF SLAYTI

const hizmetFotograflari = [
    "fotoğraflar/dugun.jpg",
    "fotoğraflar/kurumsal.webp",
    "fotoğraflar/ozel.webp"
];

let hizmetAktifFoto = 0;

const hizmetResmi = document.getElementById("hizmet-resmi");

if (hizmetResmi) {

    hizmetResmi.src = hizmetFotograflari[0];
    hizmetResmi.style.opacity = 1;

    setInterval(function () {

        hizmetResmi.style.opacity = 0;

        setTimeout(function () {

            hizmetAktifFoto++;

            if (hizmetAktifFoto >= hizmetFotograflari.length) {
                hizmetAktifFoto = 0;
            }

            hizmetResmi.src = hizmetFotograflari[hizmetAktifFoto];
            hizmetResmi.style.opacity = 1;

        }, 600);

    }, 3000);
}

