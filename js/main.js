function showSection(section) {
    const infoCard = document.getElementById('infoCard');
    const loginContainer = document.getElementById('loginContainer');
    const infoTitle = document.getElementById('infoTitle');
    const infoText = document.getElementById('infoText');
    const navButtons = document.querySelectorAll('.nav-button');

    // Убираем класс active у всех кнопок
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Добавляем класс active только нажатой кнопке
    if (section === 'main') {
        navButtons[0].classList.add('active');
        infoCard.style.display = 'none';
        loginContainer.style.display = 'block';
    } else if (section === 'parents') {
        navButtons[1].classList.add('active');
        infoTitle.textContent = 'Инструкция по работе с дневником для Преподавателей';
        infoText.textContent = 'Электронный классный журнал для школы — это новейшая система учета успеваемости. Прекрасный инструмент для администрации и учителей, который облегчает их каждодневную бумажную рутину.';
        loginContainer.style.display = 'none';
        infoCard.style.display = 'block';
    } else if (section === 'teachers') {
        navButtons[2].classList.add('active');
        infoTitle.textContent = 'Инструкция по работе с журналом студентам';
        infoText.textContent = 'Для регистрации в Электронном журнале вам необходимо получить приглашение с индивидуальным кодом у куратора Электронного журнала. Далее следуя инструкции пройти процедуру регистрации.';
        loginContainer.style.display = 'none';
        infoCard.style.display = 'block';
    }
}
// База данных пользователей (в реальном проекте это должно быть на сервере)
const users = [
    { username: "admin", password: "admin123" },
    { username: "teacher", password: "teacher123" },
    { username: "student", password: "student123" },
    { username: "prepod", password: "prepod123" },
    { username: "user", password: "password123" }
];

// Функция для показа секций
function showSection(section) {
    const infoCard = document.getElementById('infoCard');
    const loginContainer = document.getElementById('loginContainer');
    const infoTitle = document.getElementById('infoTitle');
    const infoText = document.getElementById('infoText');
    const navButtons = document.querySelectorAll('.nav-button');

    // Убираем класс active у всех кнопок
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Добавляем класс active только нажатой кнопке
    if (section === 'main') {
        navButtons[0].classList.add('active');
        infoCard.style.display = 'none';
        loginContainer.style.display = 'block';
    } else if (section === 'parents') {
        navButtons[1].classList.add('active');
        infoTitle.textContent = 'Инструкция по работе с системой для преподавателей';
        infoText.textContent = 'Электронный классный журнал для школы — это новейшая система учета успеваемости для школ и других учебных заведений. Прекрасный инструмент для администрации и учителей, который облегчает их каждодневную бумажную рутину.';
        loginContainer.style.display = 'none';
        infoCard.style.display = 'block';
    } else if (section === 'teachers') {
        navButtons[2].classList.add('active');
        infoTitle.textContent = 'Инструкция по работе с системой для студентов';
        infoText.textContent = 'Студенты имеют доступ к своему электронному дневнику, где могут просматривать расписание, оценки и задания. Система позволяет быть в курсе учебного процесса и своевременно получать важную информацию.';
        loginContainer.style.display = 'none';
        infoCard.style.display = 'block';
    }
}

// Функция обработки входа
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    // Скрываем предыдущие сообщения
    errorMessage.style.display = 'none';
    successMessage.style.display = 'none';
    
    // Проверяем существование пользователя
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Успешный вход
        successMessage.style.display = 'block';
        errorMessage.style.display = 'none';
        
        // НЕ сохраняем информацию о входе в localStorage
        // Вместо этого используем sessionStorage, который очищается при закрытии браузера
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('currentUser', username);
        
        // Определяем страницу для перенаправления в зависимости от логина
        let redirectPage;
        if (username === 'student') {
            redirectPage = 'main.html';
        } else if (username === 'prepod') {
            redirectPage = 'pr-attendance.html';
        } else {
            // Для остальных пользователей по умолчанию main.html
            redirectPage = 'main.html';
        }
        
        // Перенаправляем на соответствующую страницу через 1 секунду
        setTimeout(() => {
            window.location.href = redirectPage;
        }, 1000);
    } else {
        // Ошибка входа
        errorMessage.style.display = 'block';
        successMessage.style.display = 'none';
        
        // Очищаем поле пароля
        document.getElementById('password').value = '';
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Скрываем инфо-карточку при загрузке
    document.getElementById('infoCard').style.display = 'none';
    
    // Показываем главную секцию при загрузке
    showSection('main');
    
    // Добавляем обработчик события для формы
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Очищаем поля формы при каждой загрузке страницы
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
});