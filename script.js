دالة عرض رسالة الترحيب (المطلب الأساسي)
function showWelcome() {
    alert("Welcome to my research webpage! Thank you for visiting.");
    document.getElementById("welcome-box").innerText = "Welcome to my research webpage! Enjoy reading.";
}

// 2. دالة تغيير لون الخلفية (ميزة إضافية لتحسين التقييم)
function changeBackground() {
    if (document.body.style.backgroundColor === "lightblue") {
        document.body.style.backgroundColor = "greenyellow";
    } else {
        document.body.style.backgroundColor = "lightblue";
    }
}

// 3. دالة إظهار أو إخفاء فقرة المقدمة (ميزة إضافية لتحسين التقييم)
function toggleSummary() {
    var intro = document.getElementById("intro-section");
    if (intro.style.display === "none") {
        intro.style.display = "block";
    } else {
        intro.style.display = "none";
    }
}
