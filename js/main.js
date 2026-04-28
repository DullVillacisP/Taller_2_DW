document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;

            console.log('Formulario enviado:', { nombre, email });

            alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje. Pronto nos pondremos en contacto contigo a ${email}.`);
            
            contactForm.reset();
        });
    }

    // Suave scroll para los links de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
