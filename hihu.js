let keranjang = [];

// 1. Fungsi saat tombol "Beli Sekarang" diklik
function tambahKeKeranjang(namaProduk, hargaProduk) {
    // Cek apakah produk sudah ada di keranjang
    const itemAda = keranjang.find(item => item.nama === namaProduk);

    if (itemAda) {
        itemAda.jumlah += 1;
    } else {
        keranjang.push({
            nama: namaProduk,
            harga: hargaProduk,
            jumlah: 1
        });
    }

    perbaruiTampilanKeranjang();
    bukaKeranjang(); // Langsung membuka keranjang agar pembeli bisa melihat & lanjut bayar
}

// 2. Fungsi mengubah jumlah barang (+ atau -) di dalam keranjang
function ubahJumlah(index, perubahan) {
    keranjang[index].jumlah += perubahan;

    // Jika jumlah menjadi 0 atau kurang, hapus produk dari keranjang
    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    perbaruiTampilanKeranjang();
}

// 3. Fungsi menghapus produk dari keranjang
function hapusDariKeranjang(index) {
    keranjang.splice(index, 1);
    perbaruiTampilanKeranjang();
}

// 4. Memperbarui tampilan daftar produk & total harga di keranjang
function perbaruiTampilanKeranjang() {
    const jumlahSpan = document.getElementById('jumlah-keranjang');
    const daftarDiv = document.getElementById('daftar-item-keranjang');
    const totalSpan = document.getElementById('total-harga');

    let totalItem = 0;
    let totalHarga = 0;

    keranjang.forEach(item => {
        totalItem += item.jumlah;
        totalHarga += item.harga * item.jumlah;
    });

    if (jumlahSpan) jumlahSpan.textContent = totalItem;
    if (totalSpan) totalSpan.textContent = totalHarga.toLocaleString('id-ID');

    if (!daftarDiv) return;

    if (keranjang.length === 0) {
        daftarDiv.innerHTML = '<p class="keranjang-kosong">Keranjang masih kosong. Silakan pilih produk.</p>';
    } else {
        daftarDiv.innerHTML = '';
        keranjang.forEach((item, index) => {
            const subtotal = (item.harga * item.jumlah).toLocaleString('id-ID');
            daftarDiv.innerHTML += `
                <div class="item-keranjang">
                    <div>
                        <strong>${item.nama}</strong><br>
                        <small>Rp${item.harga.toLocaleString('id-ID')} x ${item.jumlah} = <b>Rp${subtotal}</b></small>
                    </div>
                    <div style="display: flex; gap: 5px; align-items: center;">
                        <button onclick="ubahJumlah(${index}, -1)" style="padding: 3px 8px; cursor: pointer;">-</button>
                        <span>${item.jumlah}</span>
                        <button onclick="ubahJumlah(${index}, 1)" style="padding: 3px 8px; cursor: pointer;">+</button>
                        <button class="btn-hapus" onclick="hapusDariKeranjang(${index})">Hapus</button>
                    </div>
                </div>
            `;
        });
    }
}

// 5. Membuka & Menutup Modal Keranjang
function bukaKeranjang() {
    document.getElementById('modal-keranjang').style.display = 'block';
}

function tutupKeranjang() {
    document.getElementById('modal-keranjang').style.display = 'none';
}

// 6. Proses Pembelian (Checkout)
function checkout() {
    if (keranjang.length === 0) {
        alert('Keranjang belanja Anda masih kosong! Silakan pilih produk terlebih dahulu.');
        return;
    }

    // Minta nama pembeli
    const namaPembeli = prompt('Masukkan Nama Lengkap Anda untuk konfirmasi pesanan:');
    if (!namaPembeli || namaPembeli.trim() === '') {
        alert('Pembelian dibatalkan. Nama pembeli wajib diisi.');
        return;
    }

    // Buat rincian struk pesanan
    let rincian = `=== STRUK PEMBELIAN TOKO JAYA ===\n`;
    rincian += `Pembeli: ${namaPembeli}\n\n`;

    keranjang.forEach((item, i) => {
        const subtotal = (item.harga * item.jumlah).toLocaleString('id-ID');
        rincian += `${i + 1}. ${item.nama} (${item.jumlah}x) - Rp${subtotal}\n`;
    });

    const total = document.getElementById('total-harga').textContent;
    rincian += `\nTotal Bayar: Rp${total}\n`;
    rincian += `Terima kasih telah berbelanja!`;

    alert(rincian);

    // Kosongkan keranjang setelah berhasil beli
    keranjang = [];
    perbaruiTampilanKeranjang();
    tutupKeranjang();
}

// Menutup modal saat area luar modal diklik
window.onclick = function(event) {
    const modal = document.getElementById('modal-keranjang');
    if (event.target === modal) {
        tutupKeranjang();
    }
};