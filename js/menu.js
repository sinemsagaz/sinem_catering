const menuler = {
    dugun: {
        baslik: "Düğün Organizasyonu",
        kategoriler: {
            "Başlangıç ve Mezeler": [
                "Ordövr Tabağı",
                "Haydari",
                "Humus",
                "Acılı Ezme",
                "Şakşuka",
                "Rus Salatası"
            ],
            "Ana Yemekler": [
                "Et Sote",
                "Izgara Köfte",
                "Tavuk Şiş",
                "Fırında Tavuk",
                "Kuzu Tandır"
            ],
            "Yardımcı Yemekler": [
                "Pirinç Pilavı",
                "Bulgur Pilavı",
                "Patates Püresi"
            ],
            "Salatalar": [
                "Mevsim Salata",
                "Çoban Salata",
                "Gavurdağı Salata"
            ],
            "Tatlılar": [
                "Baklava",
                "Sütlaç",
                "Şekerpare",
                "Meyve Tabağı"
            ],
            "İçecekler": [
                "Ayran",
                "Kola",
                "Meyve Suyu",
                "Su"
            ]
        },
        hazir: [
            {
                ad: "Klasik Düğün Menüsü",
                urunler: ["Ordövr Tabağı", "Et Sote", "Pirinç Pilavı", "Mevsim Salata", "Baklava", "Ayran"]
            },
            {
                ad: "Geleneksel Düğün Menüsü",
                urunler: ["Haydari", "Humus", "Kuzu Tandır", "Bulgur Pilavı", "Çoban Salata", "Şekerpare", "Ayran"]
            },
            {
                ad: "Özel Düğün Menüsü",
                urunler: ["Ordövr Tabağı", "Acılı Ezme", "Tavuk Şiş", "Pirinç Pilavı", "Gavurdağı Salata", "Baklava", "Meyve Tabağı"]
            }
        ]
    },

    kurumsal: {
        baslik: "Kurumsal Organizasyon",
        kategoriler: {
            "Çorbalar": [
                "Mercimek Çorbası",
                "Ezogelin Çorbası",
                "Domates Çorbası"
            ],
            "Ana Yemekler": [
                "Et Sote",
                "Izgara Köfte",
                "Tavuk Sote",
                "Fırında Tavuk",
                "Köri Soslu Tavuk"
            ],
            "Yardımcı Yemekler": [
                "Pirinç Pilavı",
                "Bulgur Pilavı",
                "Makarna"
            ],
            "Salatalar": [
                "Mevsim Salata",
                "Çoban Salata",
                "Akdeniz Salata"
            ],
            "Tatlılar": [
                "Sütlaç",
                "Baklava",
                "Kazandibi",
                "Meyve Tabağı"
            ],
            "İçecekler": [
                "Ayran",
                "Kola",
                "Meyve Suyu",
                "Su"
            ]
        },
        hazir: [
            {
                ad: "Ekonomik Kurumsal Menü",
                urunler: ["Mercimek Çorbası", "Tavuk Sote", "Pirinç Pilavı", "Mevsim Salata", "Sütlaç", "Su"]
            },
            {
                ad: "Standart Kurumsal Menü",
                urunler: ["Ezogelin Çorbası", "Izgara Köfte", "Bulgur Pilavı", "Çoban Salata", "Baklava", "Ayran"]
            },
            {
                ad: "Premium Kurumsal Menü",
                urunler: ["Domates Çorbası", "Et Sote", "Pirinç Pilavı", "Akdeniz Salata", "Kazandibi", "Meyve Suyu"]
            }
        ]
    },

    ozel: {
        baslik: "Özel Davet Organizasyonu",
        kategoriler: {
            "Atıştırmalıklar": [
                "Mini Sandviç",
                "Mini Pizza",
                "Sigara Böreği",
                "Paçanga Böreği"
            ],
            "Kanepeler": [
                "Peynirli Kanepe",
                "Zeytinli Kanepe",
                "Somonlu Kanepe"
            ],
            "Mezeler": [
                "Haydari",
                "Humus",
                "Acılı Ezme",
                "Şakşuka"
            ],
            "Tatlılar": [
                "Mini Ekler",
                "Brownie",
                "Mini Cheesecake",
                "Meyve Tabağı"
            ],
            "İçecekler": [
                "Limonata",
                "Meyve Suyu",
                "Kola",
                "Su"
            ]
        },
        hazir: [
            {
                ad: "Kokteyl Menü",
                urunler: ["Mini Sandviç", "Mini Pizza", "Peynirli Kanepe", "Mini Ekler", "Limonata"]
            },
            {
                ad: "Zengin Davet Menüsü",
                urunler: ["Sigara Böreği", "Paçanga Böreği", "Somonlu Kanepe", "Haydari", "Brownie", "Meyve Suyu"]
            },
            {
                ad: "Premium Özel Menü",
                urunler: ["Mini Pizza", "Somonlu Kanepe", "Humus", "Acılı Ezme", "Mini Cheesecake", "Meyve Tabağı", "Limonata"]
            }
        ]
    }
};

// Yayin/sunum oncesi gercek WhatsApp numarasini (orn. "905394417332") gir.
const WHATSAPP_TELEFON = "905394417332";

let seciliTur = "";
let seciliHazirMenu = null;

// Hazir menuleri organizasyonlarin altina yukle
function hazirMenuleriYukle() {
    for (const tur in menuler) {
        const alan = document.getElementById("hazir-" + tur);
        if (!alan) continue;

        alan.innerHTML = "";

        menuler[tur].hazir.forEach((hazirMenu, index) => {
            alan.innerHTML += `
                <div class="hazir-menu-karti">
                    <h3>${hazirMenu.ad}</h3>

                    <ul>
                        ${hazirMenu.urunler.map(urun => `<li>${urun}</li>`).join("")}
                    </ul>

                    <button type="button" onclick="hazirMenuSec('${tur}', ${index})">
                        Bu Menüyü Seç
                    </button>
                </div>
            `;
        });
    }
}

// Urun secim alanini olustur
function urunAlaniniOlustur(varsayilanUrunler = []) {
    const urunAlani = document.getElementById("menu-urunler");
    if (!urunAlani || !menuler[seciliTur]) return;

    urunAlani.innerHTML = "";

    const kategoriler = menuler[seciliTur].kategoriler;

    for (const kategori in kategoriler) {
        urunAlani.innerHTML += `<h3>${kategori}</h3>`;

        kategoriler[kategori].forEach(urun => {
            const secili = varsayilanUrunler.includes(urun);

            urunAlani.innerHTML += `
                <label class="urun-secimi">
                    <input
                        type="checkbox"
                        value="${urun}"
                        ${secili ? "checked" : ""}
                        onchange="secimleriGuncelle()"
                    >
                    ${urun}
                </label>
            `;
        });
    }
}

// Hazir menu secme
function hazirMenuSec(tur, index) {
    if (!menuler[tur] || !menuler[tur].hazir[index]) return;

    seciliTur = tur;
    seciliHazirMenu = menuler[tur].hazir[index];

    document.getElementById("secili-menu-baslik").textContent =
        menuler[tur].baslik + " - " + seciliHazirMenu.ad;

    document.getElementById("menu-olustur").style.display = "block";
    document.getElementById("menu-ozellestir").style.display = "block";

    urunAlaniniOlustur(seciliHazirMenu.urunler);
    secimleriGuncelle();

    document.getElementById("menu-olustur").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Kendi menunu olusturma
function kendiMenuOlustur(tur) {
    if (!menuler[tur]) return;

    seciliTur = tur;
    seciliHazirMenu = {
        ad: "Kendi Oluşturduğum Menü",
        urunler: []
    };

    document.getElementById("secili-menu-baslik").textContent =
        menuler[tur].baslik + " - Kendi Menüm";

    document.getElementById("menu-olustur").style.display = "block";
    document.getElementById("menu-ozellestir").style.display = "block";

    urunAlaniniOlustur([]);
    secimleriGuncelle();

    document.getElementById("menu-olustur").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Secilen urunleri guncelle
function secimleriGuncelle() {
    const secilenler = document.querySelectorAll(
        "#menu-urunler input[type='checkbox']:checked"
    );
    const liste = document.getElementById("secilen-urunler");
    if (!liste) return;

    liste.innerHTML = "";

    if (!secilenler.length) {
        liste.innerHTML = "<p>Henüz ürün seçilmedi.</p>";
        return;
    }

    secilenler.forEach(urun => {
        liste.innerHTML += `<p>✓ ${urun.value}</p>`;
    });
}

// WhatsApp uzerinden teklif gonder
function menuGonder() {
    const kisiSayisi = document.getElementById("kisiSayisi").value;
    const secilenler = document.querySelectorAll(
        "#menu-urunler input[type='checkbox']:checked"
    );

    if (!seciliTur || !menuler[seciliTur] || !seciliHazirMenu) {
        alert("Lütfen önce bir organizasyon menüsü seçin.");
        return;
    }

    if (!secilenler.length) {
        alert("Lütfen menünüz için en az bir ürün seçin.");
        return;
    }

    if (!kisiSayisi || Number(kisiSayisi) < 1) {
        alert("Lütfen kişi sayısını girin.");
        return;
    }

    let mesaj = "Merhaba, catering hizmetinizden teklif almak istiyorum.\n\n";
    mesaj += "Organizasyon: " + menuler[seciliTur].baslik + "\n";
    mesaj += "Menü: " + seciliHazirMenu.ad + "\n";
    mesaj += "Kişi Sayısı: " + kisiSayisi + "\n\n";
    mesaj += "Seçtiğim Ürünler:\n";

    secilenler.forEach(urun => {
        mesaj += "- " + urun.value + "\n";
    });

    const temizTelefon = WHATSAPP_TELEFON.replace(/\D/g, "");
    if (!temizTelefon) {
        alert("WhatsApp numarası tanımlanmamış.");
        return;
    }

    window.open(
        "https://wa.me/" + temizTelefon + "?text=" + encodeURIComponent(mesaj),
        "_blank"
    );
}

// Sayfa acildiginda hazir menuleri yukle
hazirMenuleriYukle();
