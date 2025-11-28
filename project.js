function createNavButtons() { //Функция - создает 12 кнопок для перехода
  //Контейнер кнопок в HTML 
  const nav = document.getElementById('taskNav');

  // Создаём 12 кнопок в цикле
  for (let i = 1; i <= 12; i++) {
    // Создаём новый элемент <button>
    const btn = document.createElement('button');

    // Добавляем класс для стилизации (из style.css)
    btn.className = 'task-btn';

    // Устанавливаем текст кнопки: "Задание 1", "Задание 2" и т.д.
    btn.textContent = `Задание ${i}`;

    // При клике на кнопку вызывается функция showTask с номером задания
    btn.onclick = () => showTask(i);

    // Добавляем кнопку внутрь контейнера на странице
    nav.appendChild(btn);

  }
  showTask(1);
}
function showTask(taskNumber) {
  const allTasks = document.querySelectorAll('.task')
  allTasks.forEach(task => {
    task.classList.remove('active');
  });
  const currentTask = document.getElementById(`task${taskNumber}`);
  currentTask.classList.add('active');

}

document.getElementById('showContactBtn').addEventListener('click', () => {
  document.getElementById('contact').classList.remove('hidden');
});

let clickCount = 0;
document.getElementById('clickBtn').addEventListener('click', () => {
  clickCount++
  document.getElementById('counter').textContent = clickCount
});
document.getElementById('resetBtn').addEventListener('click', () => {
  clickCount = 0
  document.getElementById('counter').textContent = clickCount
});


const quotes = [
  "Как самое надёжное пророчество, шепни себе: всё будет хорошо",
  "Главное — не упасть, а каждый раз подниматься",
  "Жизнь состоит не в том, чтобы найти себя. Жизнь состоит в том, чтобы создать себя"
]

document.getElementById('newQuoteBtn').addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  document.getElementById('quote').textContent = randomQuote
});


document.getElementById('addTaskBtn').addEventListener('click', () => {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

  if (text) {
    const li = document.createElement('li');
    li.textContent = text;
    document.getElementById('taskList').appendChild(li);
    input.value = '';
  };
});


document.getElementById('addTaskBtn5').addEventListener('click', () => {
  const input = document.getElementById('taskInput5');
  const text = input.value.trim();

  if (text) {
    const li = document.createElement('li');
    li.textContent = text + ' ';

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Удалить';
    delBtn.style.marginLeft = '10px';
    delBtn.style.background = '#f6f6f6ff';

    delBtn.onclick = () => li.remove();

    li.appendChild(delBtn);

    document.getElementById('taskList5').appendChild(li);
    input.value = '';
  };
});


document.getElementById('calcBtn').addEventListener('click', () => {
  const a = parseFloat(document.getElementById('num1').value);
  const b = parseFloat(document.getElementById('num2').value);
  const op = document.getElementById('operator').value;

  let result;
  if (isNaN(a) || isNaN(b)) {
    document.getElementById('calcResult').textContent = 'Введите числа!';
    return;
  };

  switch (op) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b !== 0) {
        result = a / b;
      } else {
        result = 'Ошибка: дление на 0';
      }
      break;
  };

  document.getElementById('calcResult').textContent = `Результат: ${result}`;
});


const images = [
  { url: 'https://i.pinimg.com/736x/67/4d/64/674d64836bcb3e08dbba18e5adee16df.jpg', title: 'Закат' },
  { url: 'https://i.pinimg.com/736x/10/e6/15/10e61575f749e24aaa521a790add3ba9.jpg', title: 'Горы' },
  { url: 'https://i.pinimg.com/736x/cb/45/5c/cb455cef2ba57c74612a5adc6b7fabcb.jpg', title: 'Пляж' }
];

const thumbnailsContainer = document.getElementById('thumbnails');
images.forEach(img => {
  const thumb = document.createElement('img');
  thumb.src = img.url;
  thumb.className = 'thumbnail';
  thumb.onclick = () => {
    document.getElementById('mainImg').src = img.url;
    document.getElementById('imgTitle').textContent = img.title;
  };
  thumbnailsContainer.appendChild(thumb);
});


let timerInterval = null;

document.getElementById('startTimerBtn').addEventListener('click', () => {
  clearInterval(timerInterval);
  let seconds = parseInt(document.getElementById('timerSec').value);
  if (isNaN(seconds) || seconds <= 0) {
    document.getElementById('timerDisplay').textContent = 'Введите секунды!';
    return;
  }

  timerInterval = setInterval(() => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    const displayText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = displayText;

    if (seconds <= 0) {
      clearInterval(timerInterval);
      document.getElementById('timerDisplay').textContent = 'Время вышло!';
    }
    seconds--;
  }, 1000);
});

document.getElementById('searchInput').addEventListener('input', () => {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const items = document.querySelectorAll('#nameList li');
  items.forEach(item => {
    const itemText = item.textContent.toLowerCase();
    if (itemText.includes(query)) {
      item.style.display = 'list-item'
    } else {
      item.style.display = 'none'
    }
  });
});

document.getElementById('quizForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const q1 = document.querySelector('input[name="q1"]:checked')?.value;
  const q2 = document.querySelector('input[name="q2"]:checked')?.value;
  let score = 0;
  let result = '';
  if (q1 === 'Париж'){
    score++
    result += 'Вопрос 1 : Правильно<br>';
  } else {
    result += 'Вопрос 1 : Неверно (правильный ответ: Париж)<br>';
  }

  if (q2 === '4') {
    score++
    result += 'Вопрос 2 : Правильно<br>';
  } else {
    result += 'Вопрос 2 : Неверно (правильный ответ: 4)<br>';
  }
  
  document.getElementById('quizResult').innerHTML = 
  `<p>Правильных: ${score} из 2</p><div>${result}</div>`
});


document.getElementById('startProgressBtn').addEventListener('click', () =>{
    const bar = document.getElementById('progressBar');
    const text = document.getElementById('progressText');

    let width = 0
    const interval = setInterval(() => {
        if (width >= 100){
            clearInterval(interval);
            return;
        }
        width += 2;
        bar.style.width = width +'%';
        text.textContent = width + '%';
    }, 60);
});

let secretNumber;

function startNewGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attemps = 0;

  document.getElementById('attempts').textContent = '0';
  document.getElementById('guessInput').value = '';
  document.getElementById('guessHint').textContent = '';
  document.getElementById('newGameBtn').classList.add('hidden');
  document.getElementById('guessBtn').disabled = false;
};

  document.getElementById('guessBtn').addEventListener('click', () => {
    const guess = parseInt(document.getElementById('guessInput').value);
    const hint = document.getElementById('guessHint');

    if (isNaN(guess) || guess < 1 || guess > 100) {
      hint.textContent = 'Введите число от 1 до 100!';
      return;
    }
    attemps++;
    document.getElementById('attempts').textContent = attemps;

    if ( guess === secretNumber){
      hint.textContent = 'Поздравляю, вы угадали';
      document.getElementById('newGameBtn').classList.remove('hidden');
      document.getElementById('guessBtn').disabled = true;
    } else if (guess < secretNumber) {
      hint.textContent = 'Больше';
    } else {
      j = hint.textContent = 'Меньше';
    }
  });
  

startNewGame();
createNavButtons();





