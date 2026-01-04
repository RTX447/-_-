// تعريف المتغيرات
const userName = { value: '' };
const userSelections = { color: '', food: '', decision: '' };

// عناصر DOM
const stages = {
    name: document.getElementById('nameStage'),
    welcome: document.getElementById('welcomeStage'),
    questions: document.getElementById('questionsStage'),
    results: document.getElementById('resultsStage')
};

const nameInput = document.getElementById('nameInput');
const startBtn = document.getElementById('startBtn');
const welcomeMessage = document.getElementById('welcomeMessage');
const continueBtn = document.getElementById('continueBtn');
const questionTitle = document.getElementById('questionTitle');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const progressFill = document.getElementById('progressFill');
const resultsContainer = document.getElementById('resultsContainer');
const restartBtn = document.getElementById('restartBtn');
const backgroundAnimation = document.getElementById('backgroundAnimation');

// الأسئلة
const questions = [
    {
        id: 'color',
        text: 'بتحبي لون إيه أكتر؟',
        options: ['أبيض', 'أزرق البحر', 'كريمي', 'وردي هادي']
    },
    {
        id: 'food',
        text: 'بتحبي إيه أكتر؟',
        options: ['بطاطس محمرة', 'بيتزا', 'شوكولاتة', 'أكل خفيف وصحي']
    },
    {
        id: 'decision',
        text: 'لو حاجة حلوة في حياتك لسه مش وقتها، تحبي؟',
        options: [
            'تسيبيها',
            'تستنيها براحتها',
            'تسيبيها بس تفضلي فاكرة إنها كانت حلوة'
        ]
    }
];

let currentQuestionIndex = 0;
let isSelecting = false; // لمنع التحديد المتعدد في نفس الوقت

// إنشاء خلفية متحركة
function createBackgroundAnimation() {
    // إنشاء فقاعات
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // حجم عشوائي
        const size = Math.random() * 80 + 20;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        // موقع عشوائي
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.top = `${Math.random() * 100}%`;
        
        // تأخير وتكرار عشوائي
        bubble.style.animationDelay = `${Math.random() * 5}s`;
        bubble.style.animationDuration = `${Math.random() * 10 + 10}s`;
        
        backgroundAnimation.appendChild(bubble);
    }
    
    // إنشاء نجوم لامعة
    for (let i = 0; i < 15; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // حجم صغير جداً
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // موقع عشوائي
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // تأخير وتكرار عشوائي
        star.style.animationDelay = `${Math.random() * 2}s`;
        star.style.animationDuration = `${Math.random() * 2 + 1}s`;
        
        backgroundAnimation.appendChild(star);
    }
}

// تغيير لون الخلفية تدريجياً
function changeBackgroundColor() {
    const colors = [
        'linear-gradient(135deg, #87CEEB 0%, #4682B4 50%, #2E5A8E 100%)',
        'linear-gradient(135deg, #A8D0E6 0%, #6A9ECA 50%, #4682B4 100%)',
        'linear-gradient(135deg, #B0E0E6 0%, #7AB8CC 50%, #4A90A4 100%)',
        'linear-gradient(135deg, #AFEEEE 0%, #7FCFCF 50%, #4FAFAF 100%)'
    ];
    
    let currentColorIndex = 0;
    
    // تغيير اللون كل 10 ثواني
    setInterval(() => {
        backgroundAnimation.style.background = colors[currentColorIndex];
        currentColorIndex = (currentColorIndex + 1) % colors.length;
    }, 10000);
}

// تهيئة التطبيق
function initApp() {
    totalQuestionsSpan.textContent = questions.length;
    updateProgress();
    
    // إنشاء خلفية متحركة
    createBackgroundAnimation();
    changeBackgroundColor();
    
    // إضافة المستمعين للأحداث
    startBtn.addEventListener('click', startTest);
    continueBtn.addEventListener('click', showQuestions);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartTest);
    
    // السماح بالبدء عند الضغط على Enter في حقل الاسم
    nameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            startTest();
        }
    });
    
    // تعيين الحد الأقصى للاسم
    nameInput.maxLength = 30;
    
    // إضافة تأثيرات لطيفة عند تحميل الصفحة
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
}

// بدء الاختبار
function startTest() {
    const name = nameInput.value.trim();
    
    if (!name) {
        showAlert('الاسم مطلوب لبدأ الاختبار. اكتبي اسمك الجميل أولاً.', 'info');
        nameInput.focus();
        return;
    }
    
    if (name.length < 2) {
        showAlert('الاسم قصير جداً. اكتبي اسمك الحقيقي يا حبيبة.', 'info');
        nameInput.focus();
        return;
    }
    
    userName.value = name;
    userSelections.color = '';
    userSelections.food = '';
    userSelections.decision = '';
    
    // عرض رسالة الترحيب
    welcomeMessage.innerHTML = `مرحباً <span style="color: #4682B4; font-weight: 600;">${name}</span>!<br>أهلاً بكِ في اختبار الاختيارات اللطيف والهادي.<br>اختياراتك البسيطة تعكس جانباً من شخصيتك الجميلة.`;
    
    // الانتقال لمرحلة الترحيب
    switchStage('welcome');
}

// الانتقال بين المراحل
function switchStage(stageName) {
    // إخفاء جميع المراحل
    Object.values(stages).forEach(stage => {
        stage.classList.remove('active');
    });
    
    // إظهار المرحلة المطلوبة
    stages[stageName].classList.add('active');
    
    // إذا كانت مرحلة الأسئلة، تحميل السؤال الأول
    if (stageName === 'questions') {
        loadQuestion();
    }
    
    // إذا كانت مرحلة النتائج، عرض النتائج
    if (stageName === 'results') {
        showResults();
    }
}

// عرض الأسئلة
function showQuestions() {
    currentQuestionIndex = 0;
    switchStage('questions');
}

// تحميل السؤال الحالي
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    
    questionTitle.textContent = question.text;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    // مسح الخيارات السابقة
    optionsContainer.innerHTML = '';
    
    // إضافة الخيارات الجديدة
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.dataset.index = index;
        optionElement.dataset.value = option;
        
        // التأخير في الظهور
        optionElement.style.animationDelay = `${index * 0.1}s`;
        optionElement.style.animation = 'fadeInUp 0.5s ease forwards';
        optionElement.style.opacity = '0';
        
        // التحقق إذا كان هذا الخيار محدداً مسبقاً
        if (userSelections[question.id] === option) {
            optionElement.classList.add('selected');
        }
        
        optionElement.addEventListener('click', () => selectOption(option, question.id, optionElement));
        optionsContainer.appendChild(optionElement);
    });
    
    // تحديث حالة زر التالي
    updateNextButton();
    updateProgress();
}

// تحديد خيار (وظيفة محسنة لمنع المشاكل)
function selectOption(option, questionId, element) {
    // منع التحديد المتعدد في نفس الوقت
    if (isSelecting) return;
    isSelecting = true;
    
    // إضافة تأثير التحديد بشكل فوري
    element.classList.add('selected');
    
    // إزالة التحديد من جميع الخيارات الأخرى
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => {
        if (opt !== element) {
            opt.classList.remove('selected');
        }
    });
    
    // حفظ الاختيار
    userSelections[questionId] = option;
    
    // تمكين زر التالي
    updateNextButton();
    
    // تسجيل الاختيار في الكونسول
    console.log(`اختيار ${questionId}: ${option}`);
    
    // إعادة تعيين حالة التحديد بعد تأخير قصير
    setTimeout(() => {
        isSelecting = false;
    }, 150);
}

// تحديث زر التالي
function updateNextButton() {
    const currentQuestionId = questions[currentQuestionIndex].id;
    const hasSelection = userSelections[currentQuestionId] !== '';
    
    if (hasSelection) {
        nextBtn.disabled = false;
        nextBtn.style.opacity = '1';
        nextBtn.style.cursor = 'pointer';
        nextBtn.style.animation = 'none';
    } else {
        nextBtn.disabled = true;
        nextBtn.style.opacity = '0.7';
        nextBtn.style.cursor = 'not-allowed';
        nextBtn.style.animation = 'none';
    }
}

// تحديث شريط التقدم
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
}

// الانتقال للسؤال التالي
function nextQuestion() {
    // التحقق من وجود إجابة للسؤال الحالي
    const currentQuestionId = questions[currentQuestionIndex].id;
    if (!userSelections[currentQuestionId]) {
        showAlert('اختاري إجابة أولاً قبل الانتقال للسؤال التالي.', 'info');
        return;
    }
    
    // الانتقال للسؤال التالي أو عرض النتائج
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        // كل الأسئلة انتهت، الانتقال للنتائج
        console.log('جميع الاختيارات:', userSelections);
        switchStage('results');
    }
}

// عرض النتائج
function showResults() {
    // إنشاء محتوى النتائج
    let resultsHTML = '';
    
    resultsHTML += `
        <div class="result-item">
            <div class="result-title">الاسم:</div>
            <div class="result-value">${userName.value}</div>
        </div>
        <div class="result-item">
            <div class="result-title">اختيار اللون:</div>
            <div class="result-value">${userSelections.color}</div>
        </div>
        <div class="result-item">
            <div class="result-title">اختيار الطعام:</div>
            <div class="result-value">${userSelections.food}</div>
        </div>
        <div class="result-item">
            <div class="result-title">اختيار القرار:</div>
            <div class="result-value">${userSelections.decision}</div>
        </div>
    `;
    
    // إضافة رسالة شخصية بناءً على الاختيارات
    const personalityMessage = generatePersonalityMessage();
    resultsHTML += `
        <div class="result-item" style="border-top: 2px solid #D1E8FF; margin-top: 20px; padding-top: 20px;">
            <div class="result-title">رسالتنا لكِ:</div>
            <div class="result-value" style="font-style: italic; line-height: 1.6;">${personalityMessage}</div>
        </div>
    `;
    
    resultsContainer.innerHTML = resultsHTML;
    
    // تسجيل النتائج في الكونسول
    console.log('نتائج الاختبار:');
    console.log('الاسم:', userName.value);
    console.log('اختيار اللون:', userSelections.color);
    console.log('اختيار الطعام:', userSelections.food);
    console.log('اختيار القرار:', userSelections.decision);
    console.log('رسالة شخصية:', personalityMessage);
    
    // إضافة تأثيرات احتفالية
    createCelebrationEffects();
}

// إنشاء رسالة شخصية بناءً على الاختيارات
function generatePersonalityMessage() {
    let message = `عزيزتي ${userName.value}، اختياراتك الجميلة تعكس شخصيتك اللطيفة. `;
    
    // تحليل اختيار اللون
    if (userSelections.color === 'أبيض') {
        message += 'حبك للون الأبيض يدل على شخصيتك النقية والبسيطة. ';
    } else if (userSelections.color === 'أزرق البحر') {
        message += 'اختيارك للون أزرق البحر يعكس شخصيتك الهادئة والمتأملة. ';
    } else if (userSelections.color === 'كريمي') {
        message += 'حبك للون الكريمي يدل على ذوقك الرفيع ورقتك. ';
    } else if (userSelections.color === 'وردي هادي') {
        message += 'اختيارك للوردي الهادي يعكس شخصيتك الرقيقة والمتفائلة. ';
    }
    
    // تحليل اختيار الطعام
    if (userSelections.food === 'بطاطس محمرة') {
        message += 'حبه للبطاطس المحمرة يدل على شخصيتك المرحة والمحبّة للمتعة البسيطة. ';
    } else if (userSelections.food === 'بيتزا') {
        message += 'اختيارك للبيتزا يدل على شخصيتك الاجتماعية والمحبّة للمشاركة. ';
    } else if (userSelections.food === 'شوكولاتة') {
        message += 'حبه للشوكولاتة يدل على شخصيتك العاطفية والحالمة. ';
    } else if (userSelections.food === 'أكل خفيف وصحي') {
        message += 'اختيارك للأكل الصحي يدل على شخصيتك الواعية والمهتمة بالتوازن. ';
    }
    
    // تحليل اختيار القرار
    if (userSelections.decision.includes('تستنيها براحتها')) {
        message += 'طريقة تعاملك مع الأشياء الحلوة في حياتك تدل على صبرك وحكمتك. ';
    } else if (userSelections.decision.includes('تسيبيها')) {
        message += 'طريقة تعاملك مع الأمور تدل على واقعيتك وقدرتك على اتخاذ القرارات. ';
    } else {
        message += 'طريقة تعاملك مع الأمور الحلوة تدل على رومانسيتك وحنينك للذكريات الجميلة. ';
    }
    
    message += 'أتمنى لكِ يوماً هادئاً مليئاً بالبهجة والراحة. ❤️';
    return message;
}

// إنشاء تأثيرات احتفالية عند ظهور النتائج
function createCelebrationEffects() {
    // إضافة فقاعات احتفائية
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            
            // حجم عشوائي
            const size = Math.random() * 40 + 10;
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            
            // موقع من أسفل الشاشة
            bubble.style.left = `${Math.random() * 100}%`;
            bubble.style.top = '100%';
            bubble.style.backgroundColor = getRandomPastelColor();
            
            // إضافة للخلفية
            backgroundAnimation.appendChild(bubble);
            
            // إزالة بعد انتهاء الأنيميشن
            setTimeout(() => {
                if (bubble.parentNode) {
                    bubble.parentNode.removeChild(bubble);
                }
            }, 15000);
        }, i * 200);
    }
}

// الحصول على لون هادئ عشوائي
function getRandomPastelColor() {
    const colors = [
        'rgba(255, 255, 255, 0.3)',
        'rgba(173, 216, 230, 0.3)',
        'rgba(240, 248, 255, 0.3)',
        'rgba(224, 255, 255, 0.3)',
        'rgba(176, 224, 230, 0.3)'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// إعادة بدء الاختبار
function restartTest() {
    // إضافة تأثير الانتقال
    document.body.style.opacity = '0.7';
    
    setTimeout(() => {
        // إعادة تعيين البيانات
        userName.value = '';
        userSelections.color = '';
        userSelections.food = '';
        userSelections.decision = '';
        currentQuestionIndex = 0;
        
        // مسح حقل الإدخال
        nameInput.value = '';
        
        // الانتقال لمرحلة الإدخال
        switchStage('name');
        nameInput.focus();
        
        // إعادة الظهور
        document.body.style.opacity = '1';
        
        // إظهار رسالة ترحيب
        showAlert('يمكنكِ البدء من جديد وإدخال اسم جديد إذا أردتِ.', 'info');
    }, 300);
}

// عرض تنبيه
function showAlert(message, type = 'info') {
    // إنشاء عنصر التنبيه
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        left: 20px;
        max-width: 500px;
        margin: 0 auto;
        padding: 15px 20px;
        background-color: ${type === 'info' ? 'rgba(232, 244, 255, 0.95)' : 'rgba(255, 232, 232, 0.95)'};
        color: ${type === 'info' ? '#2E5A8E' : '#8E2E2E'};
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        text-align: center;
        font-weight: 500;
        z-index: 1000;
        animation: fadeIn 0.5s ease;
        border: 2px solid ${type === 'info' ? 'rgba(209, 232, 255, 0.8)' : 'rgba(255, 209, 209, 0.8)'};
        backdrop-filter: blur(5px);
    `;
    
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);
    
    // إزالة التنبيه بعد 4 ثواني
    setTimeout(() => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transform = 'translateY(-20px)';
        alertDiv.style.transition = 'all 0.5s ease';
        
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 500);
    }, 4000);
}

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initApp);