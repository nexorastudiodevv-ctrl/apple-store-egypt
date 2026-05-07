document.addEventListener('DOMContentLoaded', () => {
    // 1. إعدادات الموقع المركزية (تغيير البيانات من هنا فقط)
    const siteConfig = {
        phoneNumber: "201121805600", // رقم الهاتف الدولي الجديد بدون +
        email: "info@applestore.com"  // البريد الإلكتروني
    };

    // تحديث بيانات الاتصال في الفوتر تلقائياً
    const phoneEl = document.getElementById('contact-phone');
    const emailEl = document.getElementById('contact-email');
    const copyPhoneBtn = document.getElementById('copy-phone-btn');

    // دالة لإظهار رسالة منبثقة (Toast) لتأكيد النسخ
    const showToast = (message) => {
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            document.body.appendChild(toast);
        }
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    };

    if (phoneEl) {
        phoneEl.href = `tel:+${siteConfig.phoneNumber}`;
        // تنسيق الرقم للعرض بشكل جميل (اختياري)
        phoneEl.innerText = `+${siteConfig.phoneNumber}`;
    }

    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener('click', () => {
            // نسخ الرقم إلى الحافظة عند النقر على الأيقونة
            navigator.clipboard.writeText(siteConfig.phoneNumber).then(() => {
                showToast("تم نسخ الرقم بنجاح!");
            });
        });
    }

    if (emailEl) {
        emailEl.href = `mailto:${siteConfig.email}`;
        emailEl.innerText = siteConfig.email;
    }

    // 2. منطق التعامل مع أزرار الواتساب والطلب
    // نستخدم querySelectorAll لاستهداف جميع الأزرار التي قد تفتح الواتساب
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp, .whatsapp-float');
    const orderButtons = document.querySelectorAll('.btn-buy'); // أزرار الشراء داخل كروت المنتجات

    // دالة لفتح الواتساب برسالة مخصصة
    const openWhatsApp = (productName = "أحد منتجاتكم") => {
        const message = `مرحباً، أود الاستفسار عن طلب: ${productName}`;
        const whatsappUrl = `https://wa.me/${siteConfig.phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    // إضافة مستمعي الأحداث لأزرار الواتساب العامة
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // منع الانتقال الافتراضي للرابط
            // إذا كان الزر في قسم الـ Hero، نأخذ اسم المنتج من H1
            const heroSection = document.querySelector('.hero');
            let heroProductName = "أحدث هواتف Apple في مصر"; // رسالة افتراضية لقسم Hero
            if (heroSection) {
                const heroTitle = heroSection.querySelector('h1');
                if (heroTitle) {
                    heroProductName = heroTitle.innerText.trim();
                }
            }
            openWhatsApp(heroProductName);
        });
    });

    // إضافة مستمعي الأحداث لأزرار الشراء داخل كروت المنتجات
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault(); // منع الانتقال الافتراضي للرابط
            const productCard = this.closest('.product');
            let productName = "أحد منتجاتكم";
            if (productCard) {
                const title = productCard.querySelector('h3');
                if (title) {
                    productName = title.innerText.trim();
                }
            }
            openWhatsApp(productName);
        });
    });

    // 3. تأثير الهيدر عند التمرير (لإضافة الظل)
    const header = document.querySelector('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // تشغيل الدالة مرة واحدة عند التحميل للتأكد من الحالة الأولية

    // إضافة وظيفة زر الصعود للأعلى
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. تشغيل قائمة الموبايل (Hamburger Menu) وتأثيرات الـ Reveal
    const menuToggle = document.querySelector('#mobile-menu');
    const navMenu = document.querySelector('.nav-links');
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navMenu.classList.toggle('active');
        });

        // إغلاق القائمة تلقائياً عند النقر على أي رابط (لتحسين تجربة المستخدم)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('is-active');
                navMenu.classList.remove('active');
            });
        });
    }

    // عداد تنازلي للعرض الخاص
    const countdownDate = new Date("May 20, 2026 23:59:59").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        if (distance < 0) {
            const banner = document.querySelector('.special-offer-banner');
            if (banner) banner.style.display = 'none';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if(document.getElementById("days")) document.getElementById("days").innerText = days.toString().padStart(2, '0');
        if(document.getElementById("hours")) document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        if(document.getElementById("minutes")) document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        if(document.getElementById("seconds")) document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    };

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 5. تهيئة مكتبة AOS للحركات
    AOS.init({
        duration: 1000, // مدة الحركة بالملي ثانية
        once: true,     // تشغيل الحركة مرة واحدة فقط عند التمرير لأول مرة
        offset: 100     // المسافة من أسفل الشاشة لبدء الحركة
    });
});