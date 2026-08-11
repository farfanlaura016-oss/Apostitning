document.addEventListener("DOMContentLoaded", () => {
    const depositBtn = document.getElementById("depositBtn");
    const withdrawBtn = document.getElementById("withdrawBtn");
    const modal = document.getElementById("depositModal");
    const confirmDeposit = document.getElementById("confirmDeposit");
    const depositAmount = document.getElementById("depositAmount");
    const status = document.getElementById("statusMessage");

    if (depositBtn && modal) {
        depositBtn.addEventListener("click", () => {
            modal.classList.add("show");
            depositAmount.focus();
        });
    }

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            const target = document.getElementById(button.dataset.close);
            if (target) target.classList.remove("show");
        });
    });

    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) modal.classList.remove("show");
        });
    }

    if (confirmDeposit) {
        confirmDeposit.addEventListener("click", () => {
            const amount = Number(depositAmount.value);

            if (!amount || amount <= 0) {
                alert("Ingresa un valor válido.");
                return;
            }

            localStorage.setItem("betsportBalance", amount);
            modal.classList.remove("show");
            depositAmount.value = "";
            showStatus(`Depósito registrado: $${amount.toLocaleString("es-CO")}`);
        });
    }

    if (withdrawBtn) {
        withdrawBtn.addEventListener("click", () => {
            const balance = Number(localStorage.getItem("betsportBalance") || 0);

            if (balance <= 0) {
                alert("No tienes saldo disponible para retirar.");
                return;
            }

            alert(`Saldo virtual disponible: $${balance.toLocaleString("es-CO")}`);
        });
    }

    document.querySelectorAll(".sport-item").forEach(item => {
        item.addEventListener("click", () => {
            document.querySelectorAll(".sport-item").forEach(btn => btn.classList.remove("selected"));
            item.classList.add("selected");

            const sport = item.dataset.sport;
            const names = {
                futbol: "Fútbol",
                baloncesto: "Baloncesto",
                tenis: "Tenis",
                beisbol: "Béisbol"
            };

            const title = document.querySelector(".section-title");
            if (title) title.textContent = `Destacados - ${names[sport]}`;

            showStatus(`Mercados de ${names[sport]} seleccionados.`);
        });
    });

    document.querySelectorAll(".league-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".league-tab").forEach(btn => btn.classList.remove("active"));
            tab.classList.add("active");
            showStatus(`Filtro seleccionado: ${tab.textContent}`);
        });
    });

    document.querySelectorAll(".odd").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".odd").forEach(btn => btn.classList.remove("selected"));
            button.classList.add("selected");

            const team = button.dataset.team;
            const odd = button.dataset.odd;

            const bet = {
                equipo: team,
                cuota: odd,
                fecha: new Date().toLocaleString("es-CO")
            };

            localStorage.setItem("betsportLastBet", JSON.stringify(bet));
            showStatus(`Selección agregada: ${team} — cuota ${odd}`);
        });
    });

    const historyLink = document.getElementById("historyLink");
    if (historyLink) {
        historyLink.addEventListener("click", event => {
            event.preventDefault();
            const bet = JSON.parse(localStorage.getItem("betsportLastBet") || "null");

            if (!bet) {
                alert("Todavía no tienes apuestas seleccionadas.");
                return;
            }

            alert(`Última selección\n\n${bet.equipo}\nCuota: ${bet.cuota}\nFecha: ${bet.fecha}`);
        });
    }

    const notificationsLink = document.getElementById("notificationsLink");
    if (notificationsLink) {
        notificationsLink.addEventListener("click", event => {
            event.preventDefault();
            alert("No tienes notificaciones nuevas.");
        });
    }

    function showStatus(message) {
        if (!status) return;
        status.textContent = message;

        clearTimeout(window.statusTimer);
        window.statusTimer = setTimeout(() => {
            status.textContent = "";
        }, 3000);
    }
});
