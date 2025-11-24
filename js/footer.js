// Création d'un élément personnalisé pour le footer
class NellfaaFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="footer">
                <div class="container">
                    <div class="footer-content">
                        <div class="footer-about">
                            <h3>Nell'Faa Groupe</h3>
                            <p>Votre partenaire de confiance pour des solutions de construction et de rénovation de haute qualité à Madagascar.</p>
                            <div class="footer-social">
                                <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                                <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                                <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                                <a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                            </div>
                        </div>
                        
                        <div class="footer-links">
                            <h4>Liens Rapides</h4>
                            <ul>
                                <li><a href="index.html">Accueil</a></li>
                                <li><a href="services.html">Services</a></li>
                                <li><a href="about.html">À propos</a></li>
                                <li><a href="projects.html">Projets</a></li>
                                <li><a href="contact.html">Contact</a></li>
                            </ul>
                        </div>
                        
                        <div class="footer-services">
                            <h4>Nos Services</h4>
                            <ul>
                                <li><a href="secteurs/btp.html">Bâtiment & Travaux Publics</a></li>
                                <li><a href="secteurs/immobilier.html">Immobilier</a></li>
                                <li><a href="secteurs/transport.html">Transport</a></li>
                                <li><a href="secteurs/communication.html">Communication</a></li>
                                <li><a href="secteurs/security.html">Sécurité</a></li>
                            </ul>
                        </div>
                        
                        <div class="footer-contact">
                            <h4>Contactez-nous</h4>
                            <ul>
                                <li><i class="fas fa-map-marker-alt"></i> Lot II M 122 Bis, Antananarivo 101, Madagascar</li>
                                <li><i class="fas fa-phone"></i> +261 34 12 345 67</li>
                                <li><i class="fas fa-envelope"></i> contact@nellfaagroupe.mg</li>
                                <li><i class="fas fa-clock"></i> Lun - Ven: 8h00 - 17h00</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="footer-bottom">
                        <p>&copy; ${new Date().getFullYear()} Nell'Faa Groupe. Tous droits réservés.</p>
                        <div class="footer-legal">
                            <a href="#" class="privacy-policy">Politique de confidentialité</a>
                            <a href="#" class="terms">Conditions d'utilisation</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }
}

// Enregistrement du composant personnalisé
customElements.define('nellfaa-footer', NellfaaFooter);

// Fonction pour initialiser le footer
document.addEventListener('DOMContentLoaded', function() {
    // Le footer sera automatiquement inséré grâce à la balise personnalisée
});
