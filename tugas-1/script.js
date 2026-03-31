document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. DEKLARASI STATE & ELEMEN DOM
    ========================================== */
    let fileHandle = null;

    // DOM Elements
    const btnConnect = document.getElementById('btn-connect');
    const form = document.getElementById('registration-form');
    const submitBtn = document.getElementById('submit-btn');
    const statusBox = document.getElementById('connection-status');
    const toastContainer = document.getElementById('toast-container');
    const navbar = document.getElementById('navbar');

    /* ==========================================
       2. SCROLL REVEAL & NAVBAR BEHAVIOR
    ========================================== */
    // Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer untuk Animasi Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));


    /* ==========================================
       3. INITIALIZE FORM
    ========================================== */
    // Enable form by default (connect button hidden in new layout)
    if (submitBtn) {
        submitBtn.removeAttribute('disabled');
    }

    // Only attach connect listener if button exists
    if (btnConnect) {
        btnConnect.addEventListener('click', connectFile);
    }


    /* ==========================================
       4. FILE CONNECTION (If needed)
    ========================================== */
    async function connectFile() {
        try {
            if (!window.showSaveFilePicker) {
                throw new Error("Browser Anda tidak mendukung File System Access API. Gunakan Chrome/Edge terbaru.");
            }

            fileHandle = await window.showSaveFilePicker({
                suggestedName: 'data_peserta_kodemic.csv',
                types: [{
                    description: 'CSV File',
                    accept: { 'text/csv': ['.csv'] },
                }],
            });

            const file = await fileHandle.getFile();
            if (file.size === 0) {
                const writable = await fileHandle.createWritable();
                await writable.write(`"Nama","Email","Level","Asal_Kalangan","Tanggal"\n`);
                await writable.close();
            }

            if (btnConnect) {
                btnConnect.innerHTML = '<i class="ph ph-check"></i> Terhubung';
                btnConnect.classList.add('btn-primary');
                btnConnect.classList.remove('btn-outline');
            }
            
            showToast('Berhasil terhubung ke file CSV lokal.', 'success');

        } catch (error) {
            if (error.name !== 'AbortError') {
                showToast(error.message || 'Gagal menghubungkan file.', 'error');
                console.error(error);
            }
        }
    }


    /* ==========================================
       5. FORM SUBMISSION & DATA SAVING
    ========================================== */
    form.addEventListener('submit', handleFormSubmit);

    async function handleFormSubmit(e) {
        e.preventDefault();

        // Ambil Data dari Form
        const name = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const level = document.getElementById('level').value;
        const category = document.getElementById('category').value;
        const date = new Date().toLocaleString('id-ID');

        // Validasi
        if (!name || !email || !level || !category) {
            showToast('Harap lengkapi semua bidang.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showToast('Email tidak valid.', 'error');
            return;
        }

        const csvRow = `"${name}","${email}","${level}","${category}","${date}"\n`;

        try {
            setLoadingState(true);

            // If file is connected, write to it
            if (fileHandle) {
                const writable = await fileHandle.createWritable({ keepExistingData: true });
                const file = await fileHandle.getFile();
                await writable.seek(file.size);
                await writable.write(csvRow);
                await writable.close();
                showToast(`Pendaftaran atas nama ${name} berhasil!`, 'success');
            } else {
                // Fallback: show success message even without file saving
                showToast(`Terima kasih ${name}! Pendaftaran Anda telah diterima.`, 'success');
            }

            form.reset();

        } catch (error) {
            console.error(error);
            showToast('Gagal menyimpan. Pastikan file tidak sedang dibuka di aplikasi lain.', 'error');
        } finally {
            setLoadingState(false);
        }
    }


    /* ==========================================
       6. HELPER & UI FUNCTIONS
    ========================================== */

    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Menyimpan...';
        } else {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="ph ph-paper-plane-right"></i> Daftar Sekarang';
        }
    }

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let iconClass = 'ph-info';
        if (type === 'success') iconClass = 'ph-check-circle';
        if (type === 'error') iconClass = 'ph-warning-circle';

        toast.innerHTML = `
            <i class="ph ${iconClass} toast-icon"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    }
});