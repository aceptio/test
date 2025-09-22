
document.getElementById('duration').addEventListener('input', function () {
  const duration = parseInt(this.value);
  const pricePerDay = 50000; // Contoh harga per hari (Rp)
  if (duration > 0) {
    document.getElementById('price').value = 'Rp ' + (pricePerDay * duration).toLocaleString();
  } else {
    document.getElementById('price').value = '';
  }
});

function sendToWhatsApp() {
  const console = document.getElementById('console').value;
  const duration = document.getElementById('duration').value;
  const price = document.getElementById('price').value;
  if (console && duration) {
    const message = `Halo, saya ingin menyewa ${console} selama ${duration} hari dengan total ${price}.`;
    const phone = '6281234567890'; // Ganti dengan nomor WhatsApp Anda
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  } else {
    alert('Harap lengkapi data pemesanan!');
  }
}

function scrollToBooking() {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}
    