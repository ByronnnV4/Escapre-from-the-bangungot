document.getElementById('downloadBtn').addEventListener('click', function(e) {
    // 1. Pigilan ang default action
    e.preventDefault();

    // 2. IMPORTANT: Siguraduhin na ang file name sa baba ay 
    // EKSAKTONG kapareho ng filename sa folder mo (kasama ang spaces).
    const fileName = "escape from the bangungot .zip";

    // 3. Gumawa ng temporary link sa memory
    const link = document.createElement('a');
    link.href = fileName;
    link.download = fileName; // Pinipilit nito ang browser na i-download ang file

    // 4. I-trigger ang click action
    document.body.appendChild(link);
    link.click();
    
    // 5. Linisin ang memory
    document.body.removeChild(link);

    // 6. Alert Message
    alert('Magsisimula na ang iyong bangungot... Pakitingnan ang iyong Downloads folder.');
});