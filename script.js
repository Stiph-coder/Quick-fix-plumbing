// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('quoteForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && phone && message) {
                document.getElementById('formMessage').textContent = 
                    'Thank you, ' + name + '! We will contact you soon.';
                document.getElementById('formMessage').style.color = '#1e5aa8';
                form.reset();
            } else {
                document.getElementById('formMessage').textContent = 
                    'Please fill in all fields.';
                document.getElementById('formMessage').style.color = '#ff0000';
            }
        });
    }
});

// Add smooth hover effect to service items
const serviceItems = document.querySelectorAll('.service-item');
serviceItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#fff';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#f9f9f9';
    });
});