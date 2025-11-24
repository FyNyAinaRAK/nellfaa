document.addEventListener('DOMContentLoaded', function() {
    fetch('components/footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erreur de chargement du footer');
            }
            return response.text();
        })
        .then(html => {
            const footerContainer = document.createElement('div');
            footerContainer.id = 'footer-container';
            footerContainer.innerHTML = html;
            document.body.appendChild(footerContainer);
            
            // Initialiser les composants du footer
            initFooterComponents();
        })
        .catch(error => {
            console.error('Erreur:', error);
            // Afficher un footer minimal en cas d'erreur
            const footer = document.createElement('footer');
            footer.innerHTML = `
                <div class="container">
                    <p>© ${new Date().getFullYear()} Nell'Faa Groupe. Tous droits réservés.</p>
                </div>
            `;
            document.body.appendChild(footer);
        });

    function initFooterComponents() {
        // Mettre à jour l'année
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
});