const menuBtn = document.getElementById("menuBtn");
const rrMenu = document.getElementById("rrMenu");
const closeMenu = document.getElementById("closeMenu");
const menuItems = document.querySelectorAll(".rr-links li");

menuBtn.addEventListener("click", () => {
    rrMenu.classList.add("active");
    document.body.style.overflow = "hidden";

    menuItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(25px)";

    setTimeout(() => {
        item.style.transition = "0.9s cubic-bezier(0.77,0,0.175,1)";
        item.style.opacity = "1";
        item.style.transform = "translateY(0)";
    }, index * 160);
});
});

closeMenu.addEventListener("click", () => {
    rrMenu.classList.remove("active");
    document.body.style.overflow = "auto";

    menuItems.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateY(20px)";
    });
});
document.querySelectorAll(".rr-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("rrMenu").classList.remove("active");
        document.body.style.overflow = "auto";
    });
});