
  const button = document.getElementById('runBtn');

  button.addEventListener('mouseover', () => {
    // Рахуємо доступну ширину та висоту екрана мінус розмір кнопки
    const maxX = window.innerWidth - button.offsetWidth;
    const maxY = window.innerHeight - button.offsetHeight;

    // Генеруємо випадкові координати
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Скидаємо початкове центрування transform (щоб воно не заважало)
    button.style.transform = 'none';

    // Задаємо нові координати
    button.style.left = `${randomX}px`;
    button.style.top = `${randomY}px`;
  });
