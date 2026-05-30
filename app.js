document.addEventListener("DOMContentLoaded", () => {
    console.log("页面加载完成！");

    const toggleBtn = document.getElementById("themeToggle");
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const isDark = document.body.classList.contains("dark");
        toggleBtn.textContent = isDark ? "切换浅色模式" : "切换深色模式";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });

    // 记住用户偏好
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        toggleBtn.textContent = "切换浅色模式";
    }
});
