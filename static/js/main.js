/* static/js/main.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Logic using IntersectionObserver
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 2. Navbar Background Blur on Scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'bg-slate-900/90');
            header.classList.remove('bg-slate-900/80');
        } else {
            header.classList.remove('shadow-lg', 'bg-slate-900/90');
            header.classList.add('bg-slate-900/80');
        }
    });

    // 3. Smooth active link updating (optional enhancement)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-brand-400', 'font-semibold');
            if (link.getAttribute('href').includes(current) && current !== 'contact') {
                // We exclude contact button from this specific styling if it's styled differently
                link.classList.add('text-brand-400', 'font-semibold');
                link.classList.remove('text-slate-300');
            } else if (!link.classList.contains('bg-brand-600/20')) {
                link.classList.add('text-slate-300');
            }
        });
    });

    // 4. Contact Form AJAX Submission
    const contactForm = document.getElementById('contact-form');
    const resultDiv = document.getElementById('form-result');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // UI update
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-70', 'cursor-not-allowed');

            const formData = new FormData(contactForm);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    resultDiv.classList.remove('hidden', 'bg-red-500/20', 'text-red-400', 'border', 'border-red-500/50');
                    resultDiv.classList.add('bg-emerald-500/20', 'text-emerald-400', 'border', 'border-emerald-500/50');
                    resultDiv.innerHTML = "Message sent successfully! I'll get back to you soon.";
                    contactForm.reset(); // clear form text
                } else {
                    console.log(response);
                    resultDiv.classList.remove('hidden', 'bg-emerald-500/20', 'text-emerald-400', 'border', 'border-emerald-500/50');
                    resultDiv.classList.add('bg-red-500/20', 'text-red-400', 'border', 'border-red-500/50');
                    resultDiv.innerHTML = json.message || "Something went wrong!";
                }
            })
            .catch(error => {
                console.log(error);
                resultDiv.classList.remove('hidden', 'bg-emerald-500/20', 'text-emerald-400', 'border', 'border-emerald-500/50');
                resultDiv.classList.add('bg-red-500/20', 'text-red-400', 'border', 'border-red-500/50');
                resultDiv.innerHTML = "Something went wrong! Please try again.";
            })
            .finally(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    resultDiv.classList.add('hidden');
                }, 5000);
            });
        });
    }
});
