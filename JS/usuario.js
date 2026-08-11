const unreadCount = document.getElementById("unreadCount");
const markRead = document.getElementById("markRead");
const notifications = document.querySelectorAll(".notification");

markRead.addEventListener("click", function () {
    notifications.forEach(function (notification) {
        notification.classList.remove("unread");
    });

    unreadCount.textContent = "0";
    markRead.textContent = "✓✓  Todas están leídas";
});

notifications.forEach(function (notification) {
    notification.addEventListener("click", function () {
        if (notification.classList.contains("unread")) {
            notification.classList.remove("unread");
            actualizarContador();
        }
    });
});

function actualizarContador() {
    const pendientes = document.querySelectorAll(".notification.unread").length;
    unreadCount.textContent = pendientes;
}