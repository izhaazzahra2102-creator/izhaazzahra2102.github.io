document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const userStatus = document.getElementById('user-status');
    const upgradeButton = document.getElementById('upgrade-button');
    const premiumLock = document.getElementById('premium-feature-lock');
    const chatHeader = document.querySelector('.chat-header');
    const paymentDetails = document.getElementById('payment-details');

    // **STATUS PENGGUNA (Simulasi)**
    let isPremium = false; // Default: Basic User
    const DANA_VA_NUMBER = "085892986554"; // Nomor DANA Anda disematkan di sini

    // Fungsi untuk membuat elemen pesan baru
    function createMessageElement(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        messageDiv.innerHTML = text; // Gunakan innerHTML untuk mendukung tag HTML seperti <b>
        chatBox.appendChild(messageDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Fungsi untuk menampilkan detail pembayaran
    window.showPaymentDetails = function() {
        if (!isPremium) {
            paymentDetails.classList.remove('hidden');
            upgradeButton.classList.add('hidden');
            premiumLock.classList.add('hidden'); // Sembunyikan lock saat detail pembayaran muncul
            createMessageElement(`Baik! Silakan transfer biaya langganan ke nomor DANA eksklusif Anda: <b>${DANA_VA_NUMBER}</b>. Klik 'Saya Sudah Transfer' setelah selesai.`, 'ai');
        }
    }

    // Fungsi untuk menyimulasikan konfirmasi pembayaran
    window.simulatePaymentConfirm = function() {
        // Dalam aplikasi nyata: panggil API backend untuk cek status transfer
        paymentDetails.classList.add('hidden');
        createMessageElement("⏳ Memverifikasi pembayaran... Proses ini biasanya memakan waktu 5-10 detik di sistem AI kami...", 'ai');
        
        // Simulasikan penundaan verifikasi 3 detik
        setTimeout(() => {
            upgradeToPremium();
        }, 3000); 
    }

    // Fungsi inti untuk mengaktifkan status Premium
    function upgradeToPremium() {
        isPremium = true;
        
        // Perbarui Tampilan
        userStatus.textContent = "Status: Pengguna PREMIUM";
        userStatus.classList.remove('status-basic');
        userStatus.classList.add('status-premium');
        
        upgradeButton.classList.add('hidden'); 
        premiumLock.classList.add('hidden');
        chatHeader.classList.add('premium-header'); 

        createMessageElement("🎉 **Selamat!** Nomor DANA Anda telah terverifikasi. Anda kini **Pengguna PREMIUM**. Nikmati kecepatan 5x lipat dan Mode Analisis Data Canggih tanpa batas!", 'ai');
    }

    // Fungsi untuk menyimulasikan respons AI
    function getAiResponse(userMessage) {
        const lowerCaseMsg = userMessage.toLowerCase();
        let response = "";
        let responseDelay = isPremium ? 500 : 2000; // Premium 500ms, Basic 2000ms 

        if (isPremium) {
            // **RESPONS AI UNTUK PENGGUNA PREMIUM (Lebih Cepat & Canggih)**
            if (lowerCaseMsg.includes("analisis data") || lowerCaseMsg.includes("data canggih")) {
                response = "✅ **PREMIUM ANALISIS (0.5s):** AI telah memproses data multi-vektor. Hasil: Laporan tren eksklusif dan rekomendasi untuk kuartal mendatang. Hanya untuk pengguna Premium.";
            } else if (lowerCaseMsg.includes("proyeksi")) {
                response = "🚀 **PROYEKSI PREMIUM (5x Kecepatan):** Proyeksi pasar menunjukkan potensi peningkatan 22% pada Q1 2026. Gunakan *Deep Search* untuk detail model prediktif.";
            } else {
                response = "Terima kasih, Pengguna Premium! Permintaan Anda telah diproses secara real-time. Apa yang bisa saya optimalkan untuk Anda sekarang?";
            }
        } else {
            // **RESPONS AI UNTUK PENGGUNA BASIC (Lebih Lambat & Terbatas)**
            if (lowerCaseMsg.includes("analisis data") || lowerCaseMsg.includes("proyeksi")) {
                 response = "⚠️ **FITUR TERKUNCI:** Fitur Analisis Data Canggih dan kecepatan respons tinggi hanya tersedia untuk Pengguna Premium. Upgrade dengan transfer ke nomor DANA **" + DANA_VA_NUMBER + "** untuk akses instan!";
                 responseDelay = 3000; // Delay lebih lama untuk menekankan batasan
            } else if (lowerCaseMsg.includes("halo")) {
                 response = "Halo! Saya Asisten Basic AI. Waktu tunggu respons standar adalah 2 detik. Upgrade untuk memotong waktu tunggu ini dan buka fitur canggih.";
            } else {
                 response = "Maaf, sistem AI sedang memproses. Respons dasar akan muncul sebentar lagi. (Simulasi respons lambat Basic)";
            }
        }
        
        // Simulasikan penundaan respons AI
        setTimeout(() => {
            createMessageElement(response, 'ai');
            userInput.disabled = false;
            sendButton.disabled = false;
        }, responseDelay); 
    }

    // Fungsi untuk mengirim pesan
    function sendMessage() {
        const userMessage = userInput.value.trim();
        if (userMessage === "") return;

        createMessageElement(userMessage, 'user');
        
        userInput.value = '';
        userInput.disabled = true;
        sendButton.disabled = true;

        getAiResponse(userMessage);
    }

    // Event listener untuk tombol Kirim
    sendButton.addEventListener('click', sendMessage);

    // Event listener untuk tombol Enter pada input
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Sembunyikan detail pembayaran saat pertama kali dimuat
    paymentDetails.classList.add('hidden');
});