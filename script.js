const searchEl = document.getElementById("search");
const infoEl = document.getElementById("info");
const cards = document.querySelectorAll(".family-card");

function cari() {
    const kata = searchEl.value.trim().toLowerCase();
    let tampil = 0;

    cards.forEach(function (card) {
        const baris = card.querySelectorAll("table tr");
        // baris pertama = Nama, baris ketiga = Pekerjaan
        const nama = baris[0].cells[1].textContent.toLowerCase();
        const pekerjaan = baris[2].cells[1].textContent.toLowerCase();
        const cocok = nama.includes(kata) || pekerjaan.includes(kata);

        card.style.display = cocok ? "" : "none";
        if (cocok) tampil++;
    });

    infoEl.textContent = tampil === 0
        ? "Anggota keluarga tidak ditemukan."
        : "Menampilkan " + tampil + " dari " + cards.length + " anggota keluarga.";
}

searchEl.addEventListener("input", cari);
cari();
