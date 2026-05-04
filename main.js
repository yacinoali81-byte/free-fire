
// تهيئة EmailJS
(function() {
    emailjs.init('YOUR_PUBLIC_KEY'); // استبدل بمفتاحك العام من EmailJS
})();

// متغير لتخزين كود التحقق
let verificationCode = null;

// دالة إرسال كود التحقق
async function sendVerificationCode() {
    const email = document.getElementById('email').value;
    const sendBtn = document.getElementById('sendCodeBtn');
    const feedback = document.getElementById('emailFeedback');
    
    if (!email) {
        feedback.textContent = '❌ يرجى إدخال البريد الإلكتروني أولاً';
        feedback.style.color = '#e74c3c';
        return;
    }
    
    // التحقق من صحة البريد
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        feedback.textContent = '❌ البريد الإلكتروني غير صحيح';
        feedback.style.color = '#e74c3c';
        return;
    }
    
    // تعطيل الزر وإظهار التحميل
    sendBtn.disabled = true;
    sendBtn.textContent = 'جاري الإرسال...';
    feedback.textContent = '⏳ جاري إرسال الكود...';
    feedback.style.color = '#f39c12';
    
    // إنشاء كود تحقق عشوائي
    verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    // محاكاة تأخير الإرسال
    setTimeout(() => {
        // عرض الكود في تنبيه (اختبار بدون EmailJS)
        alert(`✅ تم إنشاء كود التحقق!\n\nكودك هو: ${verificationCode}\n\nأدخل هذا الكود في الحقل أدناه لتأكيد بريدك`);
        
        feedback.textContent = '✅ تم إرسال الكود (كود اختبار)';
        feedback.style.color = '#27ae60';
        document.getElementById('codeGroup').style.display = 'block';
        document.getElementById('verificationCode').focus();
        
        // إعادة تفعيل الزر
        sendBtn.disabled = false;
        sendBtn.textContent = 'إرسال الكود';
    }, 1500);
}

// دالة التحقق من كود التحقق
function validateVerificationCode() {
    const codeInput = document.getElementById('verificationCode');
    const feedback = document.getElementById('codeFeedback');
    const code = codeInput.value;
    
    if (code === '') {
        codeInput.classList.remove('valid', 'invalid');
        feedback.textContent = '';
        return;
    }
    
    if (code === verificationCode) {
        codeInput.classList.remove('invalid');
        codeInput.classList.add('valid');
        feedback.textContent = '✅ الكود صحيح';
        feedback.style.color = '#27ae60';
    } else {
        codeInput.classList.remove('valid');
        codeInput.classList.add('invalid');
        feedback.textContent = '❌ الكود غير صحيح';
        feedback.style.color = '#e74c3c';
    }
}

// دالة التحقق من صحة البريد الإلكتروني
// دالة التحقق من صحة البريد الإلكتروني
function validateEmail() {
    const emailInput = document.getElementById('email');
    const feedback = document.getElementById('emailFeedback');
    const email = emailInput.value;
    
    // تعبير منتظم للتحقق من صحة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailInput.classList.remove('valid', 'invalid');
        feedback.textContent = '';
        feedback.style.color = '';
        return;
    }
    
    if (emailRegex.test(email)) {
        emailInput.classList.remove('invalid');
        emailInput.classList.add('valid');
        feedback.textContent = '✅ البريد الإلكتروني صحيح - اضغط إرسال الكود';
        feedback.style.color = '#27ae60';
    } else {
        emailInput.classList.remove('valid');
        emailInput.classList.add('invalid');
        feedback.textContent = '❌ البريد الإلكتروني غير صحيح';
        feedback.style.color = '#e74c3c';
    }
}

// دالة معالجة شحن العملات
function handleTopUp(event) {
    event.preventDefault();
    
    const playerId = document.getElementById('playerId').value;
    const packageSelect = document.getElementById('package').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const enteredCode = document.getElementById('verificationCode').value;
    
    // التحقق من ملء جميع الحقول
    if (!playerId || !packageSelect || !email || !phone || !enteredCode) {
        alert('يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    // التحقق من كود التحقق
    if (enteredCode !== verificationCode) {
        alert('كود التحقق غير صحيح');
        return;
    }
    
    const [diamonds, price] = packageSelect.split('-');
    
    // إنشاء كائن الشحن مع ID فريد وتاريخ
    const topUp = {
        id: 'TOPUP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
        playerId: playerId,
        diamonds: parseInt(diamonds),
        price: parseInt(price),
        email: email,
        phone: phone,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // حفظ الشحن في localStorage
    const topUps = JSON.parse(localStorage.getItem('topUps') || '[]');
    topUps.push(topUp);
    localStorage.setItem('topUps', JSON.stringify(topUps));
    
    // عرض رسالة تأكيد
    alert(`شكراً لك!\n\nتم استلام طلب شحن ${diamonds} ماسة بنجاح.\nسيتم إرسال تفاصيل الدفع إلى بريدك الإلكتروني: ${email}\n\nالسعر: ${price} دينار\n\nرقم الطلب: ${topUp.id}`);
    
    // تسجيل البيانات في console للتطوير
    console.log('بيانات الشحن:', topUp);
    console.log('عدد طلبات الشحن الكلية:', topUps.length);
    
    // مسح النموذج
    document.querySelector('form').reset();
    // إعادة التحقق بعد المسح
    validateEmail();
    validateVerificationCode();
    // إخفاء حقل الكود
    document.getElementById('codeGroup').style.display = 'none';
    verificationCode = null;
}

// إضافة مستمع الحدث للتحقق من البريد الإلكتروني
window.addEventListener('load', function() {
    const emailInput = document.getElementById('email');
    const sendCodeBtn = document.getElementById('sendCodeBtn');
    const codeInput = document.getElementById('verificationCode');
    
    if (emailInput) {
        emailInput.addEventListener('input', validateEmail);
    }
    
    if (sendCodeBtn) {
        sendCodeBtn.addEventListener('click', sendVerificationCode);
    }
    
    if (codeInput) {
        codeInput.addEventListener('input', validateVerificationCode);
    }
});