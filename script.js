// Variáveis de Estado (Pontuação inicial)
let saude = 100;
let sustentabilidade = 100;
let producao = 0;

// Elementos da Interface (DOM)
const saudeEl = document.getElementById('saude');
const sustEl = document.getElementById('sustentabilidade');
const prodEl = document.getElementById('producao');
const emojiEl = document.getElementById('coffee-emoji');
const logEl = document.getElementById('status-text');

/**
 * Função para atualizar os textos e cores na tela
 */
function atualizarInterface() {
    saudeEl.innerText = `${saude}%`;
    sustEl.innerText = `${sustentabilidade}%`;
    prodEl.innerText = `${producao} sc`;

    // Lógica visual do emoji (Feedback de estado)
    if (saude > 75) {
        emojiEl.innerText = "☕"; // Café saudável
        saudeEl.style.color = "#2e7d32";
    } else if (saude > 40) {
        emojiEl.innerText = "🍂"; // Café com pragas/fungos
        saudeEl.style.color = "#f9a825";
    } else if (saude > 0) {
        emojiEl.innerText = "🐛"; // Infestação crítica
        saudeEl.style.color = "#c62828";
    } else {
        emojiEl.innerText = "💀"; // Planta morta
        logEl.innerText = "A lavoura foi perdida. Reinicie para tentar um manejo melhor!";
    }

    // Feedback de Sustentabilidade
    if (sustentabilidade < 50) {
        sustEl.style.color = "#c62828";
    } else {
        sustEl.style.color = "#2e7d32";
    }
}

/**
 * Função principal de ações do usuário
 * @param {string} tipo - O tipo de manejo escolhido
 */
function acao(tipo) {
    if (saude <= 0) return; // Impede jogar se a planta estiver morta

    switch (tipo) {
        case 'bio':
            saude = Math.min(100, saude + 15);
            sustentabilidade = Math.min(100, sustentabilidade + 10);
            producao += 3;
            logEl.innerText = "🌿 Sucesso! O controle biológico eliminou pragas preservando os polinizadores.";
            break;

        case 'chem':
            saude = Math.min(100, saude + 35);
            sustentabilidade = Math.max(0, sustentabilidade - 25);
            producao += 8;
            logEl.innerText = "🧪 Alerta: O defensivo químico foi eficaz, mas reduziu a biodiversidade local.";
            break;

        case 'monitor':
            // O monitoramento ajuda a prevenir grandes quedas de saúde
            sustentabilidade = Math.min(100, sustentabilidade + 5);
            logEl.innerText = "🔍 Você identificou focos de ferrugem cedo! O custo de tratamento será menor.";
            break;

        case 'poda':
            saude = Math.min(100, saude + 10);
            sustentabilidade = Math.min(100, sustentabilidade + 2);
            producao += 1;
            logEl.innerText = "✂️ A poda sanitária melhorou a ventilação e reduziu a umidade (evita fungos).";
            break;
    }

    atualizarInterface();
}

/**
 * Ciclo de Vida da Planta: Pragas aparecem com o tempo
 * A saúde cai a cada 4 segundos para simular a natureza
 */
setInterval(() => {
    if (saude > 0) {
        // Se a sustentabilidade estiver baixa, as pragas atacam MAIS rápido
        let queda = sustentabilidade < 40 ? 5 : 2;
        saude = Math.max(0, saude - queda);
        atualizarInterface();
    }
}, 4000);

// Inicializa a tela
atualizarInterface();