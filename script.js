// Elementos do DOM
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const sourceText = document.getElementById('sourceText');
const targetText = document.getElementById('targetText');
const translateBtn = document.getElementById('translateBtn');
const swapBtn = document.getElementById('swapBtn');
const clearSource = document.getElementById('clearSource');
const copyBtn = document.getElementById('copyBtn');
const statusMessage = document.getElementById('statusMessage');

// Função para traduzir texto
async function translateText() {
    const text = sourceText.value.trim();
    const fromLang = sourceLang.value;
    const toLang = targetLang.value;

    if (!text) {
        showStatus('Por favor, digite um texto para traduzir.', 'error');
        return;
    }

    // Mostrar estado de carregamento
    translateBtn.classList.add('loading');
    translateBtn.querySelector('.btn-text').textContent = 'Traduzindo...';

    try {
        // Usando a API gratuita MyMemory
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang}|${toLang}`;
        
        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus === 200) {
            targetText.value = data.responseData.translatedText;
            showStatus('Tradução concluída com sucesso!', 'success');
        } else {
            throw new Error(data.responseDetails || 'Erro na tradução');
        }
    } catch (error) {
        console.error('Erro:', error);
        showStatus('Erro ao traduzir. Tente novamente.', 'error');
    } finally {
        // Remover estado de carregamento
        translateBtn.classList.remove('loading');
        translateBtn.querySelector('.btn-text').textContent = 'Traduzir';
    }
}

// Função para trocar os idiomas
function swapLanguages() {
    const tempLang = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = tempLang;

    const tempText = sourceText.value;
    sourceText.value = targetText.value;
    targetText.value = tempText;

    showStatus('Idiomas trocados!', 'info');
}

// Função para limpar o texto de origem
function clearSourceText() {
    sourceText.value = '';
    targetText.value = '';
    sourceText.focus();
    hideStatus();
}

// Função para copiar a tradução
function copyTranslation() {
    const text = targetText.value;
    
    if (!text) {
        showStatus('Nenhuma tradução para copiar.', 'error');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showStatus('Tradução copiada para a área de transferência!', 'success');
    }).catch(err => {
        console.error('Erro ao copiar:', err);
        showStatus('Erro ao copiar texto.', 'error');
    });
}

// Função para mostrar mensagens de status
function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = 'status-message ' + type;
    
    // Auto-esconder após 4 segundos
    setTimeout(() => {
        hideStatus();
    }, 4000);
}

// Função para esconder mensagem de status
function hideStatus() {
    statusMessage.className = 'status-message';
}

// Event Listeners
translateBtn.addEventListener('click', translateText);
swapBtn.addEventListener('click', swapLanguages);
clearSource.addEventListener('click', clearSourceText);
copyBtn.addEventListener('click', copyTranslation);

// Traduzir ao pressionar Ctrl+Enter
sourceText.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        translateText();
    }
});

// Permitir trocar idiomas com Enter no campo de seleção
sourceLang.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        targetLang.focus();
    }
});

targetLang.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        sourceText.focus();
    }
});
