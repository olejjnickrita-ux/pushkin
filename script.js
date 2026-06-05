const quotes = [
  '«И долго буду тем любезен я народу…»',
  '«Мой первый друг, мой друг бесценный!»',
  '«Что пройдет, то будет мило…»',
  '«Чтение — вот лучшее учение.»',
  '«Друзья мои, прекрасен наш союз!»',
  '«Я памятник себе воздвиг нерукотворный…»',
  '«Блажен, кто смолоду был молод…»'
];

const periods = [
  {
    title: 'Ранние годы',
    years: 'до 1811 года',
    questions: [
      {
        text: 'Какой язык маленький Пушкин освоил раньше всего и свободно на нём говорил?',
        options: ['Русский', 'Французский', 'Арабский'],
        correct: 1
      },
      {
        text: 'Кто оказал на Пушкина большое влияние и привил любовь к русским сказкам?',
        options: ['Мама', 'Бабушка', 'Няня Арина Родионовна'],
        correct: 2
      },
      {
        text: 'Что случилось во время прогулки маленького Саши в Юсуповом саду?',
        options: ['Он отобрал игрушечную саблю у сына императора', 'Он громко закричал, что царь ненастоящий', 'Он чуть не попал под копыта коня императора'],
        correct: 2
      },
      {
        text: 'Какое прозвище дали маленькому Пушкину французские гувернёры?',
        options: ['Маленький генерал', 'Господин Блинчик', 'Обезьяна'],
        correct: 2
      }
    ]
  },
  {
    title: 'Лицейский период',
    years: '1811–1817',
    questions: [
      {
        text: 'Что могло заставить Пушкина отложить писать стихи?',
        options: ['Любовь', 'Дружеская беседа', 'Обед', 'Ничего'],
        correct: 3
      },
      {
        text: 'Что произошло за пять минут до выступления Пушкина перед Державиным?',
        options: ['Он перепутал листы и выбежал с сатирой на лицейское начальство', 'Он понял, что текст недостаточно хорош', 'Он потерял рукопись'],
        correct: 0
      },
      {
        text: 'Свидетелем какой войны стал А. С. Пушкин?',
        options: ['Великой Отечественной войны', 'Отечественной войны', 'Второй мировой войны'],
        correct: 1
      }
    ]
  },
  {
    title: 'Петербургский период',
    years: '1817–1820',
    questions: [
      {
        text: 'Что держал Пушкин в руках на дуэли с майором Денисевичем вместо оружия?',
        options: ['Фуражку, доверху наполненную черешней', 'Сборник стихов Державина', 'Женский платок'],
        correct: 0
      },
      {
        text: 'Кто нарисовал эту карикатуру на Пушкина?',
        options: ['Антон Дельвиг', 'Александр Пушкин', 'Иван Пущин'],
        correct: 1,
        image: 'assets/caricature.png'
      },
      {
        text: 'Зачем Пушкин регулярно приходил в здание Коллегии иностранных дел?',
        options: ['Пользовался закрытой министерской библиотекой', 'Тренировался в подвале в стрельбе и фехтовании', 'Приходил только в дни выдачи жалованья'],
        correct: 1
      },
      {
        text: 'Что подарил Жуковский Пушкину после чтения рукописи «Руслана и Людмилы»?',
        options: ['Свой портрет с подписью «Победителю-ученику от побеждённого учителя»', 'Серебряную шкатулку', 'Металлическую трость'],
        correct: 0
      }
    ]
  },
  {
    title: 'Южная ссылка',
    years: '1820–1824',
    questions: [
      {
        text: 'Какая деталь помогла Пушкину избежать ссылки в Сибирь?',
        options: ['Он написал оду собаке императора', 'Мама пообещала царю лично высечь сына', 'Карамзин и Жуковский заступились за него'],
        correct: 2
      },
      {
        text: 'Какую часть полотна Айвазовский доверил писать Репину?',
        options: ['Скалы', 'Самого Пушкина', 'Лицо Пушкина'],
        correct: 1,
        image: 'assets/sea.png'
      },
      {
        text: 'Какое задание Воронцова оскорбило Пушкина?',
        options: ['Пересчитать всех бродячих собак', 'Составить отчёт о нашествии саранчи', 'Проверить чистоту в уездных тюрьмах'],
        correct: 1
      }
    ]
  },
  {
    title: 'Ссылка в Михайловское',
    years: '1824–1826',
    questions: [
      {
        text: 'Какой экзотический для русской деревни вид спорта практиковал Пушкин?',
        options: ['Бокс', 'Каратэ', 'Дзюдо'],
        correct: 0
      },
      {
        text: 'Какой запрещённый цензурой подарок привёз Пущин Пушкину?',
        options: ['Рукопись Грибоедова «Горе от ума»', 'Книгу Чаадаева «Философические письма»', 'Книгу Радищева «Путешествие из Петербурга в Москву»'],
        correct: 0,
        image: 'assets/puschin.png'
      },
      {
        text: 'Что Пушкин делал с бильярдным шаром, чтобы поддерживать форму для будущих дуэлей?',
        options: ['Ходил с шаром в руке', 'Жонглировал шарами', 'Стрелял по шарам из пистолета'],
        correct: 0
      }
    ]
  },
  {
    title: 'Болдинская осень',
    years: '1830',
    questions: [
      {
        text: 'С каким произведением связаны эти географические названия?',
        options: ['«Руслан и Людмила»', '«Дубровский»', '«Сказка о попе и работнике его Балде»'],
        correct: 1,
        images: ['assets/dubrovka.png', 'assets/kistenevo.png']
      },
      {
        text: 'Что символизируют четыре сосны, посаженные Натальей Гончаровой во Львовке?',
        options: ['Четыре важные дуэли Пушкина', 'Четыре женщины, которых любил Пушкин', 'Четверых детей поэта'],
        correct: 2,
        image: 'assets/pines.png'
      },
      {
        text: 'Музей литературных героев какого произведения находится во Львовке?',
        options: ['«Дубровский»', '«Повести Белкина»', '«Капитанская дочка»'],
        correct: 1,
        image: 'assets/estate.png'
      },
      {
        text: 'Какой массивный железный предмет Пушкин постоянно подбрасывал во время прогулок?',
        options: ['Железную чернильницу на цепочке', 'Чугунное ядро', 'Железную трость весом около 4 кг'],
        correct: 2
      }
    ]
  },
  {
    title: 'Поздний этап',
    years: '1831–1837',
    questions: [
      {
        text: 'Как морошка связана с последними днями жизни поэта?',
        options: ['Он ел её во время дуэли с Дантесом', 'Он попросил её перед смертью', 'Он отправил её Дантесу в знак примирения'],
        correct: 1,
        image: 'assets/cloudberry.png'
      },
      {
        text: 'Какая деталь, по официальной версии следствия, спасла жизнь Дантесу?',
        options: ['Фляжка в нагрудном кармане', 'Крупная стальная пуговица на мундире', 'Пачка любовных писем'],
        correct: 1
      },
      {
        text: 'Какое слово пропущено в цитате Пушкина: «…чтобы я был не поэтом, а дворцовым <…>»?',
        options: ['Слугой', 'Арапом (шутом)', 'Чиновником'],
        correct: 1
      }
    ]
  }
];

const state = {
  unlockedDoor: Number(localStorage.getItem('unlockedDoor') || 0),
  completedDoors: JSON.parse(localStorage.getItem('completedDoors') || '[]'),
  activeDoor: null,
  activeQuestion: 0,
  answered: false,
  soundEnabled: localStorage.getItem('soundEnabled') !== 'false'
};

const doorsGrid = document.getElementById('doorsGrid');
const modal = document.getElementById('questionModal');
const periodLabel = document.getElementById('periodLabel');
const progressText = document.getElementById('progressText');
const questionText = document.getElementById('questionText');
const questionImages = document.getElementById('questionImages');
const answers = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const closeModal = document.getElementById('closeModal');
const resetBtn = document.getElementById('resetBtn');
const finishResetBtn = document.getElementById('finishResetBtn');
const finishScreen = document.getElementById('finishScreen');
const quoteBox = document.getElementById('quoteBox');
const soundToggleBtn = document.getElementById('soundToggleBtn');

function saveState() {
  localStorage.setItem('unlockedDoor', String(state.unlockedDoor));
  localStorage.setItem('completedDoors', JSON.stringify(state.completedDoors));
}


function saveSoundState() {
  localStorage.setItem('soundEnabled', String(state.soundEnabled));
}

function updateSoundButton() {
  soundToggleBtn.textContent = state.soundEnabled ? 'Звук: вкл.' : 'Звук: выкл.';
}

function playTone({ frequency = 440, duration = 0.16, type = 'sine', volume = 0.18, delay = 0 }) {
  if (!state.soundEnabled) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const startTime = context.currentTime + delay;
  const endTime = startTime + duration;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, endTime);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(endTime + 0.02);

  setTimeout(() => context.close(), (duration + delay + 0.12) * 1000);
}

function playCorrectSound() {
  playTone({ frequency: 523.25, duration: 0.11, type: 'sine', volume: 0.16 });
  playTone({ frequency: 659.25, duration: 0.13, type: 'sine', volume: 0.16, delay: 0.09 });
  playTone({ frequency: 783.99, duration: 0.16, type: 'sine', volume: 0.14, delay: 0.18 });
}

function playWrongSound() {
  playTone({ frequency: 220, duration: 0.18, type: 'triangle', volume: 0.16 });
  playTone({ frequency: 164.81, duration: 0.22, type: 'triangle', volume: 0.14, delay: 0.13 });
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveSoundState();
  updateSoundButton();
  if (state.soundEnabled) {
    playTone({ frequency: 587.33, duration: 0.12, type: 'sine', volume: 0.12 });
  }
}

function renderDoors() {
  doorsGrid.innerHTML = '';

  periods.forEach((period, index) => {
    const isUnlocked = index <= state.unlockedDoor;
    const isCompleted = state.completedDoors.includes(index);
    const button = document.createElement('button');
    button.className = `door-card ${isUnlocked ? 'unlocked' : 'locked'} ${isCompleted ? 'completed' : ''}`;
    button.disabled = !isUnlocked;
    button.innerHTML = `
      <div class="door-shape">
        <span class="door-number">${index + 1}</span>
        <span class="knob"></span>
        <span class="lock">⌁</span>
      </div>
      <div class="door-title">
        ${period.title}<br><span>${period.years}</span>
        <span class="door-status">${isCompleted ? 'пройдено' : isUnlocked ? 'открыто' : 'закрыто'}</span>
      </div>
    `;
    button.addEventListener('click', () => openDoor(index));
    doorsGrid.appendChild(button);
  });
}

function openDoor(index) {
  state.activeDoor = index;
  state.activeQuestion = 0;
  showQuestion();
  modal.classList.remove('hidden');
}

function showQuestion() {
  const period = periods[state.activeDoor];
  const question = period.questions[state.activeQuestion];
  state.answered = false;

  periodLabel.textContent = `${period.title} • ${period.years}`;
  progressText.textContent = `Вопрос ${state.activeQuestion + 1} из ${period.questions.length}`;
  questionText.textContent = question.text;
  answers.innerHTML = '';
  feedback.classList.add('hidden');
  nextQuestionBtn.classList.add('hidden');

  const imageSources = question.images || (question.image ? [question.image] : []);
  questionImages.innerHTML = '';

  if (imageSources.length > 0) {
    imageSources.forEach((src) => {
      const image = document.createElement('img');
      image.className = 'question-image';
      image.src = src;
      image.alt = 'Иллюстрация к вопросу';
      questionImages.appendChild(image);
    });
    questionImages.classList.remove('hidden');
  } else {
    questionImages.classList.add('hidden');
  }

  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'answer-btn';
    button.textContent = `${String.fromCharCode(1040 + index)}) ${option}`;
    button.addEventListener('click', () => checkAnswer(index));
    answers.appendChild(button);
  });
}

function checkAnswer(index) {
  if (state.answered) return;
  state.answered = true;

  const period = periods[state.activeDoor];
  const question = period.questions[state.activeQuestion];
  const buttons = answers.querySelectorAll('.answer-btn');

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === question.correct) button.classList.add('correct');
    if (buttonIndex === index && index !== question.correct) button.classList.add('wrong');
  });

  const isCorrect = index === question.correct;
  if (isCorrect) {
    playCorrectSound();
  } else {
    playWrongSound();
  }

  feedback.textContent = isCorrect
    ? 'Верно. Можно идти дальше.'
    : `Неверно. Правильный ответ: ${question.options[question.correct]}.`;
  feedback.classList.remove('hidden');
  nextQuestionBtn.textContent = state.activeQuestion === period.questions.length - 1 ? 'Открыть следующую дверь' : 'Следующий вопрос';
  nextQuestionBtn.classList.remove('hidden');
  setRandomQuote();
}

function nextQuestion() {
  const period = periods[state.activeDoor];

  if (state.activeQuestion < period.questions.length - 1) {
    state.activeQuestion += 1;
    showQuestion();
    return;
  }

  completeDoor(state.activeDoor);
}

function completeDoor(index) {
  if (!state.completedDoors.includes(index)) {
    state.completedDoors.push(index);
  }

  if (index === state.unlockedDoor && state.unlockedDoor < periods.length - 1) {
    state.unlockedDoor += 1;
  }

  saveState();
  renderDoors();
  modal.classList.add('hidden');

  if (state.completedDoors.length === periods.length) {
    finishScreen.classList.remove('hidden');
  }
}

function setRandomQuote() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteBox.textContent = quote;
}

function resetGame() {
  state.unlockedDoor = 0;
  state.completedDoors = [];
  state.activeDoor = null;
  state.activeQuestion = 0;
  localStorage.removeItem('unlockedDoor');
  localStorage.removeItem('completedDoors');
  modal.classList.add('hidden');
  finishScreen.classList.add('hidden');
  quoteBox.textContent = quotes[0];
  renderDoors();
}

nextQuestionBtn.addEventListener('click', nextQuestion);
closeModal.addEventListener('click', () => modal.classList.add('hidden'));
resetBtn.addEventListener('click', resetGame);
finishResetBtn.addEventListener('click', resetGame);
soundToggleBtn.addEventListener('click', toggleSound);

modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.classList.add('hidden');
});

updateSoundButton();
renderDoors();
