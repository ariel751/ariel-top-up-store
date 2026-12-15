
// ======================================
// ARIEL TOP UP STORE
// DATA PRODUK
// Harga di bawah adalah harga DEMO.
// Ganti setelah menentukan harga jual sebenarnya.
// ======================================

const produk = [
    { id: 1, nama: "Paket Hemat", diamond: "86 Diamonds", harga: 20000, kategori: "hemat" },
    { id: 2, nama: "Paket Hemat Plus", diamond: "172 Diamonds", harga: 39000, kategori: "hemat" },
    { id: 3, nama: "Paket Populer", diamond: "257 Diamonds", harga: 58000, kategori: "populer" },
    { id: 4, nama: "Paket Populer Plus", diamond: "344 Diamonds", harga: 77000, kategori: "populer" },
    { id: 5, nama: "Paket Menengah", diamond: "429 Diamonds", harga: 96000, kategori: "populer" },
    { id: 6, nama: "Paket Besar", diamond: "514 Diamonds", harga: 115000, kategori: "besar" },
    { id: 7, nama: "Paket Sultan", diamond: "706 Diamonds", harga: 155000, kategori: "besar" },
    { id: 8, nama: "Paket Sultan Plus", diamond: "878 Diamonds", harga: 192000, kategori: "besar" },
    { id: 9, nama: "Paket Premium", diamond: "1412 Diamonds", harga: 305000, kategori: "besar" }
];

let produkTerpilih = null;

const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);

// ======================================
// MENAMPILKAN PRODUK
// ======================================

const daftarProduk = document.getElementById("daftar-produk");

function tampilkanProduk(data) {
    daftarProduk.innerHTML = "";

    if (data.length === 0) {
        daftarProduk.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach((item) => {
        const card = document.createElement("div");
        card.className = "produk-card";

        card.innerHTML = `
            <span class="tag">${item.kategori.toUpperCase()}</span>
            <h3>${item.nama}</h3>
            <p>${item.diamond}</p>
            <p class="price">${formatRupiah(item.harga)}</p>
            <button type="button" data-id="${item.id}">
                Pilih Paket
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            pilihProduk(item.id);
        });

        daftarProduk.appendChild(card);
    });
}

function pilihProduk(id) {
    produkTerpilih = produk.find(item => item.id === id);

    document.getElementById("produk-dipilih").textContent =
        `${produkTerpilih.nama} - ${produkTerpilih.diamond}`;

    document.getElementById("harga-dipilih").textContent =
        formatRupiah(produkTerpilih.harga);

    document.getElementById("total-harga").textContent =
        formatRupiah(produkTerpilih.harga);

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}

// Tampilkan semua produk pertama kali
tampilkanProduk(produk);

// ======================================
// FITUR PENCARIAN PRODUK
// ======================================

document.getElementById("search-produk").addEventListener("input", function () {
    const kataKunci = this.value.toLowerCase();

    const hasil = produk.filter(item =>
        item.nama.toLowerCase().includes(kataKunci) ||
        item.diamond.toLowerCase().includes(kataKunci)
    );

    tampilkanProduk(hasil);
});

// ======================================
// FILTER KATEGORI
// ======================================

document.getElementById("filter-produk").addEventListener("change", function () {
    const kategori = this.value;

    const hasil = kategori === "semua"
        ? produk
        : produk.filter(item => item.kategori === kategori);

    tampilkanProduk(hasil);
});

// ======================================
// KONFIRMASI CHECKOUT DEMO
// ======================================

document.getElementById("buat-pesanan").addEventListener("click", function () {

    if (!produkTerpilih) {
        alert("Silakan pilih paket diamond terlebih dahulu!");
        return;
    }

    const userId = document.getElementById("user-id").value.trim();
    const zoneId = document.getElementById("zone-id").value.trim();
    const nama = document.getElementById("nama-pembeli").value.trim();
    const nomor = document.getElementById("nomor-pembeli").value.trim();

    const pembayaran = document.querySelector(
        'input[name="pembayaran"]:checked'
    );

    if (!userId || !zoneId || !nama || !nomor) {
        alert("Mohon lengkapi semua informasi akun dan pembeli!");
        return;
    }

    if (!/^[0-9]+$/.test(userId) || !/^[0-9]+$/.test(zoneId)) {
        alert("User ID dan Zone ID harus berupa angka!");
        return;
    }

    if (!/^[0-9+\-\s]{9,16}$/.test(nomor)) {
        alert("Periksa kembali nomor WhatsApp kamu!");
        return;
    }

    if (!pembayaran) {
        alert("Silakan pilih metode pembayaran!");
        return;
    }

    const nomorPesanan = "ARL" + Date.now().toString().slice(-8);

    const detailPesanan = `
        <div class="demo-note">
            <strong>PESANAN DEMO BERHASIL DIBUAT</strong>
            <p>Nomor Pesanan: ${nomorPesanan}</p>
            <p>Nama: ${nama}</p>
            <p>Produk: ${produkTerpilih.diamond}</p>
            <p>User ID: ${userId} (${zoneId})</p>
            <p>Pembayaran: ${pembayaran.value}</p>
            <p>Total: ${formatRupiah(produkTerpilih.harga)}</p>
            <hr>
            <p>Ini hanya simulasi checkout. Belum ada pembayaran
            atau pengiriman diamond yang dilakukan.</p>
        </div>
    `;

    const ringkasan = document.querySelector(".order-summary");

    ringkasan.querySelector(".demo-note")?.remove();

    ringkasan.insertAdjacentHTML("beforeend", detailPesanan);

    alert(
        "Pesanan demo berhasil dibuat!\n" +
        "Nomor pesanan: " + nomorPesanan +
        "\nSilakan lihat ringkasan pesanan di website."
    );
});


// ANIMASI SAAT BAGIAN WEBSITE MUNCUL DI LAYAR

const bagianAnimasi = document.querySelectorAll(
    ".features, .section-heading, .produk-card, " +
    ".checkout-box, .transaction-section, .help-section"
);

bagianAnimasi.forEach((elemen) => {
    elemen.classList.add("reveal");
});

const observerAnimasi = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observerAnimasi.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

bagianAnimasi.forEach((elemen) => {
    observerAnimasi.observe(elemen);
});
