document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Dynamic Filtering System for Service Tags
    const tags = document.querySelectorAll('.tag-btn');
    const cards = document.querySelectorAll('.product-card');

    tags.forEach(tag => {
        tag.addEventListener('click', (e) => {
            // Update active state class on tags
            tags.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            const category = e.target.getAttribute('data-filter');

            // Hide/Show cards based on category matching
            cards.forEach(card => {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    // 2. Handle Customer Registration Form Submission
    const loyaltyForm = document.getElementById('loyaltyForm');
    
    if (loyaltyForm) {
        loyaltyForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop standard page reload
            
            // Collect user inputs
            const name = document.getElementById('fullName').value;
            const phone = document.getElementById('phone').value;
            
            if (name && phone) {
                alert(`Thank you ${name}! Redirecting you to our exclusive WhatsApp Community.`);
                // Direct the user explicitly to your specified WhatsApp community group link
                window.location.href = "https://chat.whatsapp.com/KB5YhCM0WE78GXIr6jqR6w";
            }
        });
    }

    // 3. Dynamic Active Navigation Highlights on Scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});