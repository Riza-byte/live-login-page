const pupils = document.querySelectorAll('.pupil');
const characters = document.querySelectorAll('.character');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('toggle-password');

// 1. Sichqonchani umumiy kuzatish
document.addEventListener('mousemove', (e) => {
    // Parol yashirin bo'lsa kuzatishni to'xtatish
    if (document.activeElement === passwordInput && passwordInput.type === 'password') return;

    pupils.forEach(pupil => {
        const rect = pupil.getBoundingClientRect();
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;

        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX);
        const distance = 5; 

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        pupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
});

// 2. Email kuzatish - Aynan matnga qarash
emailInput.addEventListener('input', (e) => {
    const valLength = e.target.value.length;
    // x harakati matn uzunligiga qarab (o'ngga siljiydi)
    // y harakati esa 0 bo'lishi kerak, shunda pastga qaramaydi
    const moveX = Math.min(valLength * 0.5 - 5, 8); 
    
    pupils.forEach(pupil => {
        pupil.style.transform = `translate(calc(-50% + ${moveX}px), -50%)`;
    });

    // Tana biroz egilishi
    const tilt = Math.min(valLength * 0.3, 5);
    characters.forEach(char => {
        char.style.transform = `rotate(${tilt}deg)`;
    });
});

// 3. Password holati (Hide bo'lganda qaramasin, Show bo'lganda qarasin)
const handlePasswordState = () => {
    if (passwordInput.type === 'password') {
        // HIDE holati - Personajlar orqasini o'giradi
        characters.forEach(char => char.classList.add('look-away'));
    } else {
        // SHOW holati - Personajlar yana qaraydi
        characters.forEach(char => char.classList.remove('look-away'));
    }
};

passwordInput.addEventListener('focus', handlePasswordState);

passwordInput.addEventListener('blur', () => {
    characters.forEach(char => char.classList.remove('look-away'));
});

togglePassword.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    handlePasswordState(); // Tugma bosilganda darrov holatni o'zgartirish
});
// ... (Eski kodlar saqlanadi)

const confirmPassword = document.getElementById('confirm-password');
const fullNameInput = document.getElementById('fullname');

// Ism yozayotganda ham ko'zlar kuzatsin
[fullNameInput, emailInput].forEach(input => {
    input.addEventListener('input', (e) => {
        const valLength = e.target.value.length;
        const moveX = Math.min(valLength * 0.4 - 5, 8); 
        pupils.forEach(pupil => {
            pupil.style.transform = `translate(calc(-50% + ${moveX}px), -50%)`;
        });
    });
});

// Har ikkala parol maydonida orqa o'girish
[passwordInput, confirmPassword].forEach(input => {
    input.addEventListener('focus', () => {
        if (input.type === 'password') {
            characters.forEach(char => char.classList.add('look-away'));
        }
    });
    input.addEventListener('blur', () => {
        characters.forEach(char => char.classList.remove('look-away'));
    });
});