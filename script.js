document.getElementById('btnDaftar').addEventListener('click', function() {
    const btn = document.getElementById('btnDaftar');
    const boxHasil = document.getElementById('boxHasil');

    // 1. TAHAP LOADING
    // Ubah teks tombol dan matikan (disable) tombol
    btn.innerText = "Memproses...";
    btn.disabled = true;
    btn.style.opacity = "0.7"; // Membuat tombol terlihat agak pudar saat disable
    
    // Sembunyikan box hasil selama loading (jika sebelumnya sudah ada)
    boxHasil.style.display = "none";

    // 2. JEDA 2 DETIK (Simulasi Proses)
    setTimeout(function() {
        
        // Ambil elemen input
        const inputNama = document.getElementById('inputNama');
        const inputUmur = document.getElementById('inputUmur');
        const selectKelas = document.getElementById('kelas');
        const checkDisiplin = document.getElementById('checkDisiplin');

        const nama = inputNama.value;
        const umur = parseInt(inputUmur.value);
        const namaKelas = selectKelas.options[selectKelas.selectedIndex].text;
        const isChecked = checkDisiplin.checked;

        // Tampilkan box hasil kembali
        boxHasil.style.display = "block";

        // 3. LOGIKA VALIDASI & STATUS (Sama seperti sebelumnya)
        if (nama.trim() === "") {
            setBoxStyle("#ffebee", "#c62828", "❌ Nama tidak boleh kosong");
        } else if (isNaN(umur) || umur <= 0) {
            setBoxStyle("#ffebee", "#c62828", "❌ Umur tidak valid");
        } else if (!isChecked) {
            setBoxStyle("#ffebee", "#c62828", "❌ Harap setujui komitmen kelas");
        } else {
            let status = "";
            let warnaBg = "";
            let warnaTeks = "";
            let harusReset = false;

            if (umur >= 18) {
                status = "DITERIMA";
                warnaBg = "#e8f5e9";
                warnaTeks = "#2e7d32";
                harusReset = true;
            } else if (umur >= 15 && umur <= 17) {
                status = "CADANGAN";
                warnaBg = "#fffde7";
                warnaTeks = "#fbc02d";
                harusReset = true;
            } else if (umur >= 12 && umur <= 14) {
                status = "DITOLAK";
                warnaBg = "#ffebee";
                warnaTeks = "#c62828";
            } else {
                setBoxStyle("#ffebee", "#c62828", "❌ Usia belum memenuhi syarat");
                selesaiLoading(); // Pastikan tombol aktif kembali jika gagal di sini
                return;
            }

            boxHasil.style.backgroundColor = warnaBg;
            boxHasil.style.color = warnaTeks;
            boxHasil.style.border = `1px solid ${warnaTeks}`;
            boxHasil.innerHTML = `<strong>Halo, ${nama}</strong><br>Kelas: ${namaKelas}<br>Status: <strong>${status}</strong>`;

            if (harusReset) {
                inputNama.value = "";
                inputUmur.value = "";
                selectKelas.selectedIndex = 0;
                checkDisiplin.checked = false;
            }
        }

        // 4. KEMBALIKAN TOMBOL KE SEMULA
        selesaiLoading();

    }, 2000); // 2000 milidetik = 2 detik

    // Fungsi pembantu untuk mengaktifkan kembali tombol
    function selesaiLoading() {
        btn.innerText = "Daftar Kelas";
        btn.disabled = false;
        btn.style.opacity = "1";
    }

    function setBoxStyle(bg, color, pesan) {
        boxHasil.style.backgroundColor = bg;
        boxHasil.style.color = color;
        boxHasil.style.border = `1px solid ${color}`;
        boxHasil.innerText = pesan;
    }
});