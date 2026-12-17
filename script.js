// 1. ضع رقم الواتساب الخاص بك هنا (بالصيغة الدولية بدون علامة +)
// مثال لمصر: 201000000000 | مثال للسعودية: 966500000000
const MY_WHATSAPP = "201000000000";

// 2. قائمة مشاريعك (عدل البيانات دي وحط مشاريعك الحقيقية)
const myProjects = [
    {
        title: "نظام إدارة مبيعات ومخازن",
        category: "system",
        categoryName: "أنظمة إدارة",
        description: "سيستم متكامل لإدارة الفواتير، المخازن، وحسابات العملاء والموردين بواجهة سريعة وسهلة.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
        liveLink: "#" // حط هنا رابط المعاينة للموقع لو مرفوع أونلاين
    },
    {
        title: "متجر إلكتروني لبيع الملابس",
        category: "store",
        categoryName: "متاجر إلكترونية",
        description: "متجر إلكتروني متجاوب مع الهواتف، يدعم سلة المشتريات، خيارات الدفع، ولوحة تحكم للمنتجات.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
        liveLink: "#"
    },
    {
        title: "موقع شركة مقاولات وعقارات",
        category: "company",
        categoryName: "مواقع شركات",
        description: "موقع تعريفي فخم يعرض مشاريع الشركة، خدماتها، ونموذج تواصل مباشر للعملاء.",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
        liveLink: "#"
    }
];

// دالة عرض المشاريع في الصفحة
function displayProjects(filter = 'all') {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    const filtered = filter === 'all' 
        ? myProjects 
        : myProjects.filter(p => p.category === filter);

    filtered.forEach(project => {
        const card = `
            <div class="project-card">
                <img src="${project.image}" alt="${project.title}" class="project-img">
                <div class="project-content">
                    <div class="project-category">${project.categoryName}</div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="card-actions">
                        <a href="${project.liveLink}" target="_blank" class="btn btn-outline">معاينة الموقع</a>
                        <button onclick="orderSimilar('${project.title}')" class="btn btn-order">اطلب مثله</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += card;
    });
}

// دالة الفلترة عند الضغط على الأزرار
function filterProjects(category, clickedButton) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');
    displayProjects(category);
}

// دالة النزول لنموذج الطلب وتعبئته تلقائياً باسم المشروع
function orderSimilar(title) {
    document.getElementById('projectDetails').value = `أرغب في تصميم موقع مشابه لمشروع: (${title})`;
    document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' });
}

// دالة إرسال البيانات للواتساب
function sendToWhatsApp(e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value;
    const type = document.getElementById('projectType').value;
    const details = document.getElementById('projectDetails').value;

    const message = `مرحباً، أريد طلب موقع جديد من خلال معرض أعمالك:%0A%0A` +
                    `*الاسم:* ${name}%0A` +
                    `*نوع الموقع:* ${type}%0A` +
                    `*التفاصيل:* ${details}`;

    window.open(`https://wa.me/${MY_WHATSAPP}?text=${message}`, '_blank');
}

// تشغيل عرض المشاريع عند فتح الصفحة
displayProjects();