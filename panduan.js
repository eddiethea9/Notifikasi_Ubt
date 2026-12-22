// Data 20 langkah panduan (silakan ganti link gambar dan teks sesuai kebutuhan)
const dataPanduan = [
    {
        judul: "1. Masuk ke Admin",
        gambar: "image/1.png",
        penjelasan: "Pilih tombol <b>Admin</b> di sudut kanan atas, berikutnya akan muncul tampilan untuk memasukan PIN."
    },
    {
        judul: "2. Masukan PIN Admin",
        gambar: "image/2.png",
        penjelasan: "Masukan PIN standar <b>1234</b>"
    },
    {
        judul: "3. Tampilan: List/Grid",
        gambar: "image/3.png",
        penjelasan: "Pilih tombol <b>Tampilan: List/Grid</b> untuk merubah tampilan Menu."
    },
    {
        judul: "4. Mode Tampilan",
        gambar: "image/4.png",
        penjelasan: "Untuk merubah Tampilan Menu Pilih salah satu <b>Tampilan: List</b> atau <b>Tampilan: Grid</b> kemudian pilih tombol <b>Simpan</b>, Maka Tampilan Menu akan berubah sesuai dengan yang Anda pilih."
    },
    {
        judul: "5. PIN",
        gambar: "image/5.png",
        penjelasan: "Pilih tombol <b>PIN</b> untuk mengganti PIN standar."
    },
    {
        judul: "6. Ubah PIN Admin",
        gambar: "image/6.png",
        penjelasan: "Untuk mengganti PIN standar, silahkan masukan PIN lama dan PIN baru, kemudian pilih tombol <b>SIMPAN PIN BARU</b>"
    },
    {
        judul: "7. Tambah",
        gambar: "image/7.png",
        penjelasan: "Pilih tombol <b>Tambah</b> untuk menambah Menu baru."
    },
    {
        judul: "8. Tambah Menu Baru",
        gambar: "image/8.png",
        penjelasan: "Silahkan masukan nama Makanan/Minuman dan masukan Harga,<br>Kemudian pilih Kategori untuk menyimpan Menu ke Kategori: Makanan/Minuman/Paket Combo/Paket Promo/Lainnya.<br>Kemudian pilih <b>Foto dari Galeri</b> untuk menambahkan Foto Menu.<br>Kemudian pilih tombol <b>Simpan Menu</b>.<br><br>Untuk Kategori <b>Paket Promo</b> memiliki 2 Jenis Promo:<br>Pilih <b>Diskon (%)</b> kemudian masukan nilai persentase untuk Promo yang Anda berikan pada Menu.<br>Pilih <b>+ Free (Bonus)</b> kemudian masukan Bonus apa yang Anda berikan pada Menu.<br>pilih tombol <b>SIMPAN MENU</b> untuk menyimpan."
    },
    {
        judul: "9. Edit",
        gambar: "image/9.png",
        penjelasan: "Pilih tombol <b>Edit</b> untuk mengEdit atau menghapus <b>Nama Kios/Cafe</b>, <b>Logo Kios/Cafe dan <b>Daftar Menu Saat Ini</b>."
    },
    {
        judul: "10. Edit Kios & Menu",
        gambar: "image/10.png",
        penjelasan: "Masukan nama pada kolom <b>Nama Kios/Cafe</b> untuk mengganti nama Kios/Cafe Anda.<br><b>Pilih Logo</b> untuk mengganti Logo Kios/Cafe Anda.<br>Pada <b>Daftar Menu Saat Ini</b> Anda bisa mengEdit atau mengHapus Menu pada setiap Kategori."
    },
    {
        judul: "11. Kategori",
        gambar: "image/11.png",
        penjelasan: "Pilih tombol <b>Kategori</b> untuk menambah, mengEdit atau mengHapus Kategori."
    },
    {
        judul: "12. Kelola Kategori Menu",
        gambar: "image/12.png",
        penjelasan: "Masukan Nama Kategori Baru pada kolom, kemudian pilih tombol <b>Tambah</b> Kategori baru akan tersimpan.<br>Pilih tombol <b>Edit</b> pada salah satu Kategori untuk mengedit Nama Kategori.<br>Pilih tombol <b>Hapus</b> pada salah satu Kategori Baru, untuk menghapus Kategori Baru.<br><br>Untuk Kategori bawaan tidak bisa dihapus, hanya bisa di Edit."
    },
    {
        judul: "13. Mata Uang",
        gambar: "image/13.png",
        penjelasan: "Pilih tombol <b>Mata Uang</b> untuk memilih Mata Uang dari beberapa Negara."
    },
    {
        judul: "14. Pilih Mata Uang",
        gambar: "image/14.png",
        penjelasan: "Pilih salah satu <b>Mata Uang</b> dari beberapa Negara. kemudian pilih tombol <b>Simpan</b><br><br>Untuk saat ini fitur <b>QRIS</b> hanya berlaku pada jenis Mata Uang <b>IDR</b> Indonesia."
    },
    {
        judul: "15. QRIS",
        gambar: "image/15.png",
        penjelasan: "Pilih tombol <br>QRIS</b> untuk mengatur metode pembayaran menggunakan QRIS."
    },
    {
        judul: "16. Pengaturan QRIS",
        gambar: "image/16.png",
        penjelasan: "Pilih tombol <b>Pilih Gambar QRIS dari Galeri</b> untuk menambahkan gambar kode QRIS, geser kebawah kemudian pilih tombol tutup, kode QRIS akan tersimpan.<br>Pilih tombol <b>Input/Tempel Kode QRIS</b> untuk menambahkan kode QRIS, geser kebawah kemudian pilih tombol tutup, kode QRIS akan tersimpan.<br>Pastikan Tombol yang ada disamping <b>Otomatis isi nominal transaksi (QRIS Dinamis)</b> dengan status menyala/ON, agar setiap transaksi, pada bagian nominal pembayaran otomatis tanpa harus menambahkan nominal secara manual.<br>Untuk menghapus Kode QRIS geser kebawah kemudian pilih tombol <b>Hapus QRIS</b> kode QRIS akan terhapus.<br>Untuk Kode pembayaran QRIS bisa menggunakan Aplikasi DANA, OVO, Mobile Banking atau yang lainnya.<br><br>Contoh Menggunakan Aplikasi DANA: Buka <b>Aplikasi DANA</b> Anda dan Pastikan Aplikasi DANA anda sudah Premium, kemudian pilih Bisnis dan pilih tombol <b>BUAT QRIS USAHA</b>, masukan Nama Kios/Cafe Anda dan seterusnya, sampai mendapatkan Kode QRIS."
    },
    {
        judul: "17. RESET DATA HARIAN",
        gambar: "image/17.png",
        penjelasan: "Pilih tombol <b>RESET DATA HARIAN</b> berfungsi hanya untuk menghapus Data harian, tidak menghapus semua Data Keuangan.<br> Untuk Data Keuangan atau semua Data Transaksi seperti: Harian, Bulanan dan Tahunan yang tersimpan di <b>DATA TRANSAKSI</b> tidak akan terhapus, tetap aman."
    },
    {
        judul: "18. DATA TRANSAKSI",
        gambar: "image/18.png",
        penjelasan: "Pilih tombol <b>DATA TRANSAKSI</b> untuk membuka semua Data Transaksi Pendapatan dan Pengeluaran."
    },
    {
        judul: "19. DATA PENDAPATAN",
        gambar: "image/19.png",
        penjelasan: "Pada <b>DATA PENDAPATAN</b> semua Data Pendapatan Harian, Bulanan dan Tahunan ditampilkan di halaman ini.<br>Jika pilih tombol <b>RESET DATA TRANSAKSI</b> di halaman ini dan mengkonfirmasi tindakan RESET, maka semua Data Transaksi Pendapatan dan Pengeluaran pada Harian, Bulanan dan Tahunan akan terhapus."
    },
    {
        judul: "20. DATA PENGELUARAN",
        gambar: "image/20.png",
        penjelasan: "Pada <b>DATA PENGELUARAN</b> semua Data Pengeluaran Harian, Bulanan dan Tahunan ditampilkan di halaman ini.<br>Untuk memasukan Data Pengeluaran pilih tombol <b>+ Tambah Data Pengeluaran</b>, masukan Keterangan Pengeluaran dan Nominalnya kemudian pilih tombol <b>Simpan</b>.<br>Jika pilih tombol <b>RESET DATA TRANSAKSI</b> di halaman ini dan mengkonfirmasi tindakan RESET, maka semua Data Transaksi Pendapatan dan Pengeluaran pada Harian, Bulanan dan Tahunan akan terhapus."
    },
    {
        judul: "21. Backup Data",
        gambar: "image/21.png",
        penjelasan: "Pilih tombol <b>Backup Data</b> untuk Backup semua Data transaksi keuangan kedalam Cloud yang anda pilih.<br><br>Misal menggunakan Google Drive, pilih tombol <b>Backup Data</b> secara Default akan langsung diarahkan ke Google drive sesuai dengan akun Google pada Device anda, kemudian buat Folder baru dan Simpan.<br>Jika sudah melakukan tahap ini dan jika ada transaksi baru, maka setiap membuka Aplikasi akan muncul perintah Update, dan jika tidak ada Transaksi baru maka perintah Update tidak akan muncul."
    },
    {
        judul: "22. Rp",
        gambar: "image/22.png",
        penjelasan: "Pilih tombol mata uang <b>Rp</b> untuk menampilkan Total Pendapatan Harian."
    },
    {
        judul: "23. CEK & PRINT",
        gambar: "image/23.png",
        penjelasan: "Pilih tombol <b>CEK & PRINT</b> untuk menampilkan <b>Daftar Pesanan Aktif</b>"
    },
    {
        judul: "24. Daftar Pesanan Aktif",
        gambar: "image/24.png",
        penjelasan: "Pada tampilan <b>Daftar Pesanan Aktif</b> ada beberapa fitur:<br>Pilih <b>Pemesan (Opsional)</b> untuk memberikan Nama dan Alamat Pemesan pada Struk.<br>Pilih <b>No. Meja (Opsional)</b> untuk memberikan Nomor Meja Pemesan pada Struk.<br>Pilih tombol <b>BAYAR QRIS</b> untuk melakukan Pembayaran melalui QRIS, dengan syarat kode QRIS sudah ditambahkan, maka akan menampilkan kode QRIS dan siap di Scan.<br>Pilih tombol <b>Batal</b> transaksi akan dibatalkan.<br>Pilih tombol <b>OKE</b> Transaksi dilanjutkan, dan muncul tampilan Print Struk."
    },
    {
        judul: "25. Print Struk",
        gambar: "image/25.png",
        penjelasan: "Pada tampilan <b>Print Struk</b> untuk Konfirmasi Transaksi.<br>Pilih tombol <b>Share Struk</b> untuk membagikan Struk Digital, jika status transaksi Sukses, Data keuangan akan tersimpan di DATA TRANSAKSI dan diakumulasi dengan Data transaksi sebelumnya.<br>Pilih tombol <b>PRINT STRUK</b> untuk Print Struk ke mesin Printer, jika status Transaksi Sukses, Data keuangan akan tersimpan di DATA TRANSAKSI dan diakumulasi dengan Data transaksi sebelumnya.<br>Pilih tombol <b>Batal</b> maka Transaksi dibatalkan."
    },
    {
        judul: "26. Tombol icon Kertas",
        gambar: "image/26.png",
        penjelasan: "Pilih tombol <b>icon Kertas</b> maka akan menampilkan daftar Transaksi Struk harian, dan bisa mengulang Print Struk tanpa menambah Transaksi baru, pada fitur ini juga menampilkan pesanan yang sudah dilayani atau belum dilayani."
    },
    {
        judul: "27. Cari Menu",
        gambar: "image/27.png",
        penjelasan: "Pilih kolom <b>Cari Menu</b> untuk mencari Menu dengan cepat."
    }
];

// Render 20 item panduan ke dalam HTML
const guideList = document.getElementById("guide-list");

dataPanduan.forEach((item) => {
    const card = document.createElement("div");
    card.className = "guide-card";

    card.innerHTML = `
        <div class="guide-img-wrapper">
            <img src="${item.gambar}" alt="${item.judul}" loading="lazy">
            <span class="zoom-hint">Klik untuk zoom</span>
        </div>
        <div class="guide-text">
            <h3>${item.judul}</h3>
            <p>${item.penjelasan}</p>
        </div>
    `;

    const imgWrapper = card.querySelector(".guide-img-wrapper");
    imgWrapper.addEventListener("click", () => {
        openModal(item.gambar, item.judul, item.penjelasan);
    });

    guideList.appendChild(card);
});

// 3. Logika pencarian (setelah kartu dirender)
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const emptyState = document.getElementById("empty-state");

function stripHtml(html) {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
}

function filterPanduan() {
    const keyword = searchInput.value.trim().toLowerCase();
    clearSearchBtn.hidden = keyword.length === 0;

    const cards = guideList.querySelectorAll(".guide-card");
    let visibleCount = 0;

    cards.forEach((card, index) => {
        const item = dataPanduan[index];
        const teksGabungan = `${item.judul} ${stripHtml(item.penjelasan)}`.toLowerCase();
        const isMatch = keyword === "" || teksGabungan.includes(keyword);

        card.style.display = isMatch ? "" : "none";
        if (isMatch) {
            visibleCount++;
        }
    });

    emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterPanduan);

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterPanduan();
    searchInput.focus();
});

// 4. Logika modal & zoom gambar
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");
const closeBtn = document.querySelector(".close-btn");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const resetZoomBtn = document.getElementById("resetZoomBtn");

let currentScale = 1;

function openModal(src, title, desc) {
    modal.classList.add("active");
    modalImg.src = src;
    modalCaption.innerHTML = `<strong>${title}</strong><br>${desc}`;
    currentScale = 1;
    applyZoom();
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function applyZoom() {
    modalImg.style.transform = `scale(${currentScale})`;
}

zoomInBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (currentScale < 3) {
        currentScale += 0.25;
        applyZoom();
    }
});

zoomOutBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (currentScale > 0.5) {
        currentScale -= 0.25;
        applyZoom();
    }
});

resetZoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentScale = 1;
    applyZoom();
});

closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("modal-content-wrapper")) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }
});