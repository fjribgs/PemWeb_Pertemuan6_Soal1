// BAGIAN A: DEBUGGING
// SOAL A1 - Tombol Navbar Tidak Bisa Diklik
// Penjelasan : Class yang dipanggil pada querySelector salah
// Seharusnya '.btn-nav' bukan '.btn-nav-salah'

// const btnNav = document.querySelector('.btn-nav-salah');

const btnNav = document.querySelector('.btn-nav');

btnNav.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Selamat Datang di TaskFlow');
})

// SOAL A2 - Teks Heading Tidak Berubah
// Penjelasan : Selector h1 di HTML belum ditambahkan id
// Sehingga tidak dapat terbaca oleh JavaScript
const heading = document.getElementById('hero-heading');

heading.innerText = 'TaskFlow - Solusi Tim Modern';

// SOAL A3 - Logika Hitung Fitur Tidak Benar
// Penjelasan : Ada kesalahan dalam pemanggilan class
// Seharusnya '.feature-card' bukan '.feature-cards'
// Lalu pada looping seharusnya i < cards.length agar tidak
// melewati total kartu yang sudah dihitung

// const cards = document.querySelectorAll('.feature-cards');

const cards = document.querySelectorAll('.feature-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
    total++;
}

console.log('Jumlah fitur: ' + total);

// BAGIAN B: BUILDING
// SOAL B1 - Tombol 'Coba Gratis' Dinamis (Manipulasi DOM)

const btnPrimary = document.querySelector('.btn-primary');

btnPrimary.addEventListener('click', function(e) {
    e.preventDefault();

    btnPrimary.innerText = 'Mendaftar...';
    btnPrimary.style.backgroundColor = "#94a3b8";

    setTimeout(() => {
        btnPrimary.innerText = 'Coba Gratis 14 Hari';
        btnPrimary.style.backgroundColor = "#6366f1";
    }, 2000)
})


// SOAL B2 - Highlight Kartu Fitur Saat Diklik (Manipulasi DOM)

const featureCards = document.querySelectorAll('.feature-card');
const featureCardsActive = document.querySelectorAll('.feature-card.active')

featureCards.forEach((featureCard) => {
    featureCard.addEventListener('click', function(e) {
        e.preventDefault();

        featureCards.forEach((featureCard) => featureCard.classList.remove("active"));

        featureCard.classList.add("active");
    })
})

// SOAL B3 - Validasi dan Hitung Karakter Input (Algoritma Sederhana)

const reviewInput = document.getElementById("review-input");
const reviewBtn = document.getElementById("review-btn");
const reviewMsg = document.getElementById("review-msg");

reviewBtn.addEventListener('click', function(e) {
    e.preventDefault();

    if (reviewInput.value.trim().length == 0) {
        reviewMsg.innerText = 'Ulasan tidak boleh kosong';
        reviewMsg.style.color = '#ef4444';
    } else if (reviewInput.value.trim().length < 10) {
        reviewMsg.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.';
        reviewMsg.style.color = '#f97316';
    } else {
        reviewMsg.innerText = 'Ulasan berhasil dikirim! Terima kasih.';
        reviewMsg.style.color = '#22c55e';
    }
})
