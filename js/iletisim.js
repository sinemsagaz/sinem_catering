document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("iletisimFormu");
    const durumKutusu = document.getElementById("formDurumu");

    if (!form || !durumKutusu) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const adSoyad = document.getElementById("adSoyad").value.trim();
        const telefon = document.getElementById("telefon").value.trim();
        const eposta = document.getElementById("eposta").value.trim();
        const organizasyonTuru = document.getElementById("organizasyonTuru").value;
        const mesaj = document.getElementById("mesaj").value.trim();

        if (!adSoyad || !telefon || !eposta || !organizasyonTuru || !mesaj) {
            durumKutusu.style.display = "block";
            durumKutusu.style.color = "#9b1c1c";
            durumKutusu.textContent = "Lütfen tüm zorunlu alanları eksiksiz doldurun.";
            return;
        }

        const epostaGecerli = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta);
        if (!epostaGecerli) {
            durumKutusu.style.display = "block";
            durumKutusu.style.color = "#9b1c1c";
            durumKutusu.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            return;
        }

        durumKutusu.style.display = "block";
        durumKutusu.style.color = "#142B4A";
        durumKutusu.textContent =
            "Teşekkürler " + adSoyad + ", mesajınız alındı. En kısa sürede dönüş yapılacaktır.";

        form.reset();
    });
});