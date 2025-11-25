
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form-footer');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput.validity.valid) {
                // Add your newsletter subscription logic here
                console.log('Subscribed with:', emailInput.value);

                // Show success message
                const successMsg = document.createElement('div');
                successMsg.className = 'newsletter-success';
                successMsg.textContent = 'Merci pour votre inscription !';
                this.appendChild(successMsg);

                // Reset form
                this.reset();

                // Remove success message after 3 seconds
                setTimeout(() => {
                    successMsg.remove();
                }, 3000);
            }
        });
    }
