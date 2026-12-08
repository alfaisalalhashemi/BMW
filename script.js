// تأثير ظهور عناصر الموقع عند التمرير
const elements = document.querySelectorAll(
    ".card, .spec, .gallery img, .video-box"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

elements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    observer.observe(element);
});

// رسالة ترحيب في وحدة تحكم المتصفح
console.log("Welcome to BMW PREMIUM!");
console.log("Explore the world of BMW.");