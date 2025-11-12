// Versão simples da calculadora de IMC
document.getElementById('calcularIMC').onclick = function() {
    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);
    
    if (!altura || !peso || altura <= 0 || peso <= 0) {
        alert('Por favor, preencha altura e peso com valores válidos!');
        return;
    }
    
    const imc = (peso / ((altura / 100) * (altura / 100))).toFixed(2);
    alert('Seu IMC é: ' + imc);
};

// Lógica simples para alarmes
// Botão adicionar alarme
document.getElementById('adicionarAlarme').onclick = function() {
    alert('⏰ Novo alarme será adicionado em breve!');
};

// Alarmes existentes - versão única
const alarmes = document.querySelectorAll('input[type="checkbox"][id^="alarme"]');
alarmes.forEach(function(alarme) {
    alarme.onchange = function() {
        const numero = this.id.replace('alarme', '');
        const estado = this.checked ? 'ativado' : 'desativado';
        alert('Alarme ' + numero + ' ' + estado);
    };
});