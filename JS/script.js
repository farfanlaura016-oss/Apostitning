function confirmarApuesta() {
    var valor = document.getElementById("valorApostar").value;
    
    if (valor <= 0 || !valor) {
        alert("⚠️ Por favor ingresa un monto válido a apostar.");
    } else {
        alert(
            "✅ ¡APUESTA CONFIRMADA EXITOSAMENTE!\n\n" +
            "• Seleccionado: Real Madrid vs Barcelona (Gana Real Madrid)\n" +
            "• Cuota: 1.85\n" +
            "• Monto Apostado: €" + valor + "\n" +
            "• Ganancia Potencial: €" + (valor * 1.85).toFixed(2) + "\n\n" +
            "ID de Apuesta: #BET-" + Math.floor(100000 + Math.random() * 900000)
        );
    }
}
