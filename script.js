/* * Mason Pine Hotel Scripts
 * File: script.js
 * ----------------------------------------------------
 * Catatan: File ini berisi semua logika JavaScript, termasuk 
 * simulasi pemindaian NFC untuk formulir registrasi.
 */

/**
 * Fungsi simulasi pemindaian NFC e-KTP.
 * Mengisi input NIK setelah jeda waktu simulasi.
 */
function simulateNFCSCAN() {
    const button = document.getElementById('nfc-scan-button');
    const status = document.getElementById('nfc-status');
    const nikInput = document.getElementById('nik-input');

    if (!button || !status || !nikInput) {
        console.error("Elemen NFC tidak ditemukan di halaman.");
        return;
    }
    
    button.disabled = true;
    status.innerHTML = `<span class="text-gold-accent flex items-center justify-center">
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Memindai e-KTP (Simulasi)...
    </span>`;

    setTimeout(() => {
        status.innerHTML = `<span class="text-green-600 font-semibold flex items-center justify-center">
            <svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Pemindaian Berhasil. Data NIK Terisi.
        </span>`;
        nikInput.value = '327301xxxxxxxx0001';
        button.disabled = false;
    }, 3000);
}

// Fungsi inisialisasi pada saat dokumen dimuat (jika ada)
document.addEventListener('DOMContentLoaded', () => {
    // Logika tambahan jika diperlukan, misalnya inisialisasi formulir.
});