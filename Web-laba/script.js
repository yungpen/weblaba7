document.addEventListener('DOMContentLoaded', function () {

    // --- Логика для формы РЕГИСТРАЦИИ ---
    const registerForm = document.getElementById('registerForm');
    
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        if (name.trim() === '') {
            alert('Ошибка: Пожалуйста, введите ваше имя.');
            return;
        }

        if (password.length < 8) {
            alert('Ошибка: Пароль должен содержать минимум 8 символов.');
            return;
        }

        alert(`Пользователь ${name} успешно зарегистрирован с email: ${email}!`);
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        modal.hide();
        registerForm.reset();
    });

    // --- Логика для формы АВТОРИЗАЦИИ ---
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Имитируем проверку данных.
        // Правильный email: "user@test.com", пароль: "password123"
        if (email === 'user@test.com' && password === 'password123') {
            alert('Добро пожаловать! Вы успешно вошли в систему.');
            const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            modal.hide();
            loginForm.reset();
        } else {
            alert('Ошибка: Неверный email или пароль.');
        }
    });
});