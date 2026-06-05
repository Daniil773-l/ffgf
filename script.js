document.querySelector('.cta-button').addEventListener('click', () => {
    alert('Ваш путь к здоровью начинается прямо сейчас!');
});

document.getElementById('btn-alert').addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Пользователь нажал на контакты');
    alert('Напишите нам на: info@sportlife.com');
});