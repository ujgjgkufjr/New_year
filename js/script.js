//В массиве "keywords" пишем корни слов.
const wishesDictionary = [
    {
        keywords: ['груст', 'не очень', 'плох', 'устал', 'тяжел', 'боле', 'печаль'],
        wishes: [
            "Не грусти! ✨ Новый год — это время чудес. Пусть все печали останутся в старом году, а новый принесет только радость!",
            "Слышу, что вам немного тяжело... Обязательно отдохните в праздники. Пусть близкие окружат вас заботой и теплом! 💖"
        ]
    },
    {
        keywords: ['люб', 'парн', 'девушк', 'сердц', 'возлюблен', 'чувств'],
        wishes: [
            "Любовь — это волшебство! 💘 Пусть в новом году ваше сердце будет согрето взаимными чувствами, а рядом будет самый родной человек.",
            "Желаю вам океан любви и романтики в новом году! Пусть каждый день будет как в сказке. 💕"
        ]
    },
    {
        keywords: ['деньг', 'работ', 'карьер', 'стратегия', 'успех', 'бизнес', 'богат'],
        wishes: [
            "Отличные планы! 💼 Пусть в новом году карьера идет в гору, проекты приносят удовольствие, а доход только растет!",
            "Желаю вам финансового благополучия и карьерных высот! Пусть любое дело спорится в руках. 💰"
        ]
    },
    {
        keywords: ['здоров', 'спорт', 'сил', 'энерг'],
        wishes: [
            "Здоровье — это главное! 🍏 Желаю вам крепкого иммунитета, бодрости духа и отличного самочувствия в новом году!",
            "Пусть новый год принесет вам много энергии, сил и отличное настроение! Занимайтесь любимым спортом и будьте счастливы. 🏃‍♀️"
        ]
    },
    {
        keywords: ['мир', 'спокойств', 'дом', 'уют', 'семь'],
        wishes: [
            "Семья и уют — это самое ценное. 🏡 Пусть ваш дом всегда будет полной чашей, а за столом собираются самые близкие люди!",
            "Желаю вам гармонии, мира и спокойствия. Пусть в вашем доме всегда будет тепло и уютно! 🕯️"
        ]
    }
];
//Общие пожелания (если ни одно ключевое слово не совпало)
const generalWishes = [
    "Пусть Новый год принесет вам столько счастья, сколько снежинок в эту ночь! ❄️",
    "Желаю, чтобы все ваши заветные мечты обязательно сбылись в новом году! 🌟",
    "Пусть каждый день будет наполнен теплом, уютом и радостью! 🥂",
    "Пусть удача сопутствует вам во всех начинаниях, а близкие всегда будут рядом! 💖"
];
//Диалог
const dialogData = [
    {
        botText: "Добро пожаловать! ✨ Как ваше настроение в преддверии Нового года?",
        placeholder: "Например: отличное, немного устал..."
    },
    {
        botText: "Таакс, уже звучит интересно! 🎄 А как вы провели этот год?",
        placeholder: "Можете кратко, можете расширенно, я всему рада!"
    },
    {
        botText: "Чудесно, я записываю дальше! И еще скромный вопрос: о чем вы сейчас мечтаете больше всего?",
        placeholder: "Поделитесь сокровенным..."
    }
];

let currentStep = 0;
let userAnswers = []; // Сюда будем собирать все ответы пользователя
//Находим элементы
const botTextElement = document.getElementById('botText');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const restartArea = document.getElementById('restartArea');
const restartBtn = document.getElementById('restartBtn');
const inputArea = document.getElementById('inputArea');

// ===== Секретные прозвища =====
//Значение — объект: greeting (уникальное поздравление) + optional wishes (если заменить стандартные)
const specialNicknames = {
    "Алинка": {
        greeting: "Алинка, заинька моя!🐰 Я тебя узнала!🎀💕 С Новым годом, пусть этот год будет таким же мягким и пушистым, как ты! В жизни происходит много трудностей, но ты не одна, не забывай это. На этой круглой планете ты имеешь свое значение в жизни других людей, как и в своей.🧁 Я тебе желаю много счастья и чуда в твоей светлой жизни!💌🌹"
    },
    "Даша": {
        greeting: "Джаным!☀️ Ты — свет этого года! У нас бывают разлады, но я тебя безумно люблю и ценю. Спасибо, что ты присутствуешь в моей жизни, и мы вместе проживаем и грустные и счастливые периоды в нашей жизни.💮 Желаю тебе хорошего конца и начала Нового года, постараемся вместе и все пройдем. Люблю!💌🌷"
    },
    "Ира": {
        greeting: "Доня!🐱 Желаю тебе в новом году только сливок и никаких собак! Мур-мур! Ввхвх, но а так новый год мы будем встречать практически вместе. Ты большая молодец, я рада, что ты сейчас счастлива, не смотря на всякие переменные.🏵️ Давай и следующий год вместе проведем, вместе будем радоваться, грустить и тосковать. Люблю тебя!💌💐"
    },
    "Татьяна": {
        greeting: "Мамулечка моя любимая!💖 Спасибо, что зашла на мой сайт, как тебе? Спасибо тебе за этот прекрасный год, за то, что каждый раз поддерживаешь меня в моих начинаниях, и вместе со мной проходишь трудности и радости.🎀🧸 Буду продолжать тебя радовать и дальше, а ты будь счастлива! Пусть твой год будет волшебным! Знай, я всегда на твоей стороне, будь еще более уверена в себе. Ты слишком хороша для этих людей!💌🌸💮"
    },
    "Сергей": {
        greeting: "Мой старший бро!🍫 Хочу сказать тебе, что ты большой молодец. Никогда не сомневайся в своих начинаниях, ты со всем справишься, и у тебя всегда есть и будут люди, которые тебя поддержат и в трудную минуту, и в минуту радости.⭐ Давай в следующем году постараемся еще сильнее вместе, я очень рада нашему взаимодействию, правда, это прекрасное чувство для меня, что ты есть!💌💟"
    },
    "Дарья": {
        greeting: "Дашенька!🤗 Ты проделала великий путь, путь война с его препятствиями, радостями и недостатками. Ты невероятный человек, прекрасный, спасибо. что ты есть в моей жизни и в жизни других людей.🌷 Пусть следующий год принесет тебе столько же счастья, сколько и ты даешь другим, и некого волшебства в твою жизнь, люблю, ценю.💌🌺"
    },
    "Настя": {
        greeting: "Моя дорогая!🎀 Поздравляю тебя с наступающим или уже наступившим новым годом. Хорошо ли все у тебя?  Я бы хотела больше с тобой разговаривать. Ты для меня важный человек в жизни и самая прекрасная и милая девушка, иди своей дорогой, у тебя все получится.🏵️ Я в тебя всего верю, и постараюсь быть только на твоей стороне, ты хорошо стараешься.💌🌸🌹"
    },
    "Разият": {
        greeting: "Ого! Не ожидала тебя тут увидеть, но подготовилась. С наступающим или уже наступившим Новым годом, Разият.🐱 Я уверена, ты хороший человек, который идет своим индивидуальным путем, где наши дороги расходились, но это не отменяет, что ты была моей первой подругой в вирте.🧁 Я благодарна тебе за все то счастливое время, проведенное вместе, за всю твою любовь и заботу. Живи счастливо и своим выбором.💌🌷"
    },
    "Нурсулу": {
        greeting: "Нурси, моя старшенькая!🎀💕 Мне приятно, что я нашла в захудалом вирте тебя, и наше взаимодействие только крепчает и хорошеет, как настоящее вино. Поздравляю тебя с Наступающим Новым годом или уже Наступившим Новым годом!🎀🧸 А, да, эт я вытворила с сайтом, надеюсь, тебе понравится, хоть и вкусы у меня специфичные. Но с тобой же общаюсь, значит вкусы слишком хороши хотя бы в каком-то направлении!💌🌸💮"
    },
    "Аделина": {
        greeting: "Моя няшечка-вкусняшечка!🤗 Поздравляю тебя с Наступающим или уже Наступившим Новым годом! Хотела бы тебя порадовать, поэтому ты сейчас читаешь этот текст. В мире много злых людей, обиженных, непроработанных, мы сами можем быть таким человеком для кого-то, но тебе не стоит на них зацикливаться.💮 Ты умница, хорошо трудишься и стараешься не только во благо себе. Желаю тебе только самого хорошего в этом интересном мире, а я буду рядом и поддержу.💌💟"
    },
};

//есть ли в ответах пользователя секретное прозвище
function findSpecialNickname(answers) {
    const fullText = answers.join(' ').toLowerCase();
    for (const nickname in specialNicknames) {
        if (fullText.includes(nickname.toLowerCase())) {   // ← .toLowerCase() для ключа
            return { nickname, ...specialNicknames[nickname] };
        }
    }
    return null;
}

//Анализ ответов и выдача пожеланий
// Анализ ответов и выдача пожеланий
function generateSmartWish(answers) {
    console.log('=== DEBUG ===');
    console.log('answers:', answers);
    console.log('fullText:', answers.join(' ').toLowerCase());
    console.log('specialNicknames keys:', Object.keys(specialNicknames));

    const special = findSpecialNickname(answers);
    console.log('special:', special);

    if (special) {
        console.log('→ Возвращаю greeting для:', special.nickname);
        return special.greeting;
    }

    const fullText = answers.join(' ').toLowerCase();
    let matchedWishes = [];

    wishesDictionary.forEach(category => {
        const hasKeyword = category.keywords.some(keyword => fullText.includes(keyword));
        if (hasKeyword) {
            matchedWishes.push(...category.wishes);
        }
    });

    if (matchedWishes.length > 0) {
        return matchedWishes[Math.floor(Math.random() * matchedWishes.length)];
    }

    if (generalWishes.length > 0) {
        return generalWishes[Math.floor(Math.random() * generalWishes.length)];
    }

    return "Пусть Новый год принесёт вам счастье! ❄️";
}
//Еще работа диалога
function handleSend() {
    const userText = userInput.value.trim();
    if (userText === "") return; //Если пусто — игнорируем

    //Сохраняем ответ пользователя в память
    userAnswers.push(userText);
    userInput.value = ""; //Очищаем поле
    currentStep++;

    //Если ответили на все вопросы
    if (currentStep >= dialogData.length) {
        //Генерируем умное пожелание
        const smartWish = generateSmartWish(userAnswers);
        botTextElement.innerHTML =
            `Спасибо за ваши ответы! 🎉<br><br><strong>${smartWish || "…пожелание не сгенерировалось"}</strong>`;
        //Прячем ввод, показываем кнопку "Заново"
        inputArea.style.display = 'none';
        restartArea.style.display = 'block';
    } else {
        //Задаем следующий вопрос
        botTextElement.innerText = dialogData[currentStep].botText;
        userInput.placeholder = dialogData[currentStep].placeholder;
    }
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

//Сброс (Заново)
restartBtn.addEventListener('click', () => {
    currentStep = 0;
    userAnswers = []; // Очищаем память
    botTextElement.innerText = dialogData[0].botText;
    userInput.placeholder = dialogData[0].placeholder;
    inputArea.style.display = 'flex';
    restartArea.style.display = 'none';
});

//Секундомер
const timerBlock = document.getElementById('newyear');
const startTimerBtn = document.getElementById('startTimerBtn');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let timerInterval;
let isTimerStarted = false;

function startCountdown() {
    if (isTimerStarted) return;
    isTimerStarted = true;

    // Берем текущий год
    let currentYear = new Date().getFullYear();
    let targetDate = new Date(`2026-01-01T00:00:00`).getTime();
// Если Новый год уже прошел, ставим следующий
    if (targetDate - new Date().getTime() < 0) {
        targetDate = new Date(`${currentYear + 1}-01-01T00:00:00`).getTime();
    }

    function updateTimer() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            timerBlock.innerHTML = "С Новым годом! 🎉";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.innerText = String(days).padStart(2, '0');
        hoursEl.innerText = String(hours).padStart(2, '0');
        minutesEl.innerText = String(minutes).padStart(2, '0');
        secondsEl.innerText = String(seconds).padStart(2, '0');
    }

    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

// Запуск при клике на кнопку "Second" в шапке
startTimerBtn.addEventListener('click', (event) => {
    event.preventDefault(); // ← ЭТА СТРОКА ОСТАНАВЛИВАЕТ ПЕРЕЗАГРУЗКУ СТРАНИЦЫ!
    startCountdown();
});
//Запуск при НАВЕДЕНИИ МЫШКИ на таймер
timerBlock.addEventListener('mouseenter', startCountdown);
//Запуск при КЛИКЕ на сам таймер (полезно для телефонов)
timerBlock.addEventListener('click', startCountdown);
