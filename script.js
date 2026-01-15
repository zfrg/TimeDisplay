function updateTime() {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString();
    document.getElementById('time').innerText = `${formattedTime}`;
}
setInterval(updateTime, 0);
updateTime(); // 初始时调用一次