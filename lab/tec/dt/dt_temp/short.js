// short.js - Epoch Date breve: GG/MM/AA, con AA = anni dalla Nuova Era (Anno 0 = 1969)
(function () {
    const ANNO_EPOCH = 1969;

    const oggi = new Date();
    const giorno = String(oggi.getDate()).padStart(2, '0');
    const mese = String(oggi.getMonth() + 1).padStart(2, '0'); // i mesi partono da 0
    const anno = String(oggi.getFullYear() - ANNO_EPOCH).padStart(2, '0');

    const el = document.getElementById('sed');
    if (el) {
        el.textContent = giorno + '/' + mese + '/' + anno;
    }
})();
