document.addEventListener('DOMContentLoaded', () => {
    const langToggle = document.getElementById('lang-toggle');
    const body = document.body;
    const translatableElements = document.querySelectorAll('[data-en]');

    let currentLang = 'en';

    langToggle.addEventListener('click', () => {
        if (currentLang === 'en') {
            switchToArabic();
        } else {
            switchToEnglish();
        }
    });

    function switchToArabic() {
        currentLang = 'ar';
        body.classList.remove('lang-en');
        body.classList.add('lang-ar');
        body.dir = 'rtl';
        langToggle.textContent = 'English';
        
        translatableElements.forEach(el => {
            el.textContent = el.getAttribute('data-ar');
        });

        // Update placeholders for form
        document.querySelector('input[name="name"]').placeholder = 'الاسم الكامل';
        document.querySelector('input[name="email"]').placeholder = 'البريد الإلكتروني';
        document.querySelector('input[name="youtube"]').placeholder = 'رابط قناة اليوتيوب';
        document.querySelector('textarea[name="message"]').placeholder = 'أخبرنا عن موسيقاك';
    }

    function switchToEnglish() {
        currentLang = 'en';
        body.classList.remove('lang-ar');
        body.classList.add('lang-en');
        body.dir = 'ltr';
        langToggle.textContent = 'العربية';
        
        translatableElements.forEach(el => {
            el.textContent = el.getAttribute('data-en');
        });

        // Update placeholders for form
        document.querySelector('input[name="name"]').placeholder = 'Full Name';
        document.querySelector('input[name="email"]').placeholder = 'Email';
        document.querySelector('input[name="youtube"]').placeholder = 'YouTube Channel Link';
        document.querySelector('textarea[name="message"]').placeholder = 'Tell us about your music';
    }

    // Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
