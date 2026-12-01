// Mengambil elemen DOM
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const scrollTopBtn = document.getElementById('scrollToTop');

// 1. MENU RESPONSIF MOBILE
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if (navLinks.classList.contains('active')) {
        menuToggle.textContent = 'TUTUP';
    } else {
        menuToggle.textContent = 'MENU';
    }
});

// Menutup menu saat link di dalam diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.textContent = 'MENU';
    });
});

// 2. TOMBOL HILANG-MUNCUL SCROLL TO TOP
window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// Aksi lompat ke atas dengan efek smooth
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

<script>
  function bukaForm() {
    document.getElementById("Daftar Sekarang").style.display = "block";
  }

  function tutupForm() {
    document.getElementById("Daftar Sekarang").style.display = "none";
  }
</script>