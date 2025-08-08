function atualizarContatosKPI(novoValor) {
    const elementos = document.querySelectorAll('.kpi-content .kpi-value');
    elementos.forEach(el => el.textContent = novoValor);
}

