// Elementos Estruturais do DOM
const form = document.getElementById('cadastroForm');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const confirmaSenha = document.getElementById('confirmaSenha');

// Componentes de Feedback e Automação
const togglePasswordBtn = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');
const strengthMeter = document.querySelector('.strength-meter');
const strengthText = document.getElementById('strength-text');
const btnSubmit = document.getElementById('btnSubmit');
const btnText = btnSubmit.querySelector('.btn-text');
const spinner = btnSubmit.querySelector('.spinner');
const successMessage = document.getElementById('success-message');

// Eventos de Validação Real-Time (Blur ao Sair) [cite: 98, 99]
nome.addEventListener('blur', () => validarCampo(nome, validarNome));
email.addEventListener('blur', () => validarCampo(email, validarEmail));
confirmaSenha.addEventListener('blur', () => validarCampo(confirmaSenha, validarConfirmaSenha));

// Eventos Customizados do Campo de Senha
senha.addEventListener('input', () => analisarForcaSenha(senha.value));
senha.addEventListener('blur', () => validarCampo(senha, validarSenha));

// Automação de UX: Exibir/Ocultar Senha
togglePasswordBtn.addEventListener('click', () => {
    const tipoAtual = senha.getAttribute('type');
    if (tipoAtual === 'password') {
        senha.setAttribute('type', 'text');
        eyeIcon.setAttribute('data-lucide', 'eye-off');
    } else {
        senha.setAttribute('type', 'password');
        eyeIcon.setAttribute('data-lucide', 'eye');
    }
    lucide.createIcons(); // Recarrega os ícones alterados
});

// Mecanismo de Validação Genérica [cite: 101]
function validarCampo(input, funcaoValidadora) {
    const msgErro = document.getElementById(input.id + '-error');
    const resultado = funcaoValidadora(input.value);

    if (!resultado.valido) {
        input.classList.add('error');
        input.classList.remove('success');
        msgErro.textContent = resultado.mensagem;
        return false;
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        msgErro.textContent = '';
        return true;
    }
}

// Métricas e Critérios de Regras [cite: 115]
function validarNome(valor) {
    if (!valor.trim()) return { valido: false, mensagem: 'O preenchimento do nome é obrigatório.' };
    if (valor.trim().length < 3) return { valido: false, mensagem: 'O nome deve conter pelo menos 3 caracteres.' };
    return { valido: true };
}

function validarEmail(valor) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; /* [cite: 123] */
    if (!valor) return { valido: false, mensagem: 'O endereço de e-mail é obrigatório.' };
    if (!regex.test(valor)) return { valido: false, mensagem: 'Insira um formato corporativo válido (ex: nome@empresa.com).' };
    return { valido: true };
}

function validarSenha(valor) {
    if (valor.length < 8) return { valido: false, mensagem: 'A senha necessita de no mínimo 8 caracteres.' };
    if (!/[A-Z]/,test(valor) && !/[A-Z]/.test(valor)) return { valido: false, mensagem: 'Inclua ao menos uma letra maiúscula.' }; // [cite: 129]
    if (!/[0-9]/.test(valor)) return { valido: false, mensagem: 'Inclua ao menos um algarismo numérico.' }; // [cite: 133]
    if (!/[^A-Za-z0-9]/.test(valor)) return { valido: false, message: 'Inclua ao menos um caractere especial (!@#$).' };
    return { valido: true };
}

function validarConfirmaSenha(valor) {
    if (!valor) return { valido: false, mensagem: 'Por favor, confirme a sua senha.' };
    if (valor !== senha.value) return { valido: false, mensagem: 'As senhas digitadas não são idênticas.' };
    return { valido: true };
}

// Automação da Barra de Força da Senha [cite: 173, 174]
function analisarForcaSenha(valor) {
    strengthMeter.className = 'strength-meter';
    
    if (valor.length === 0) {
        strengthText.textContent = 'Segurança da senha';
        strengthText.style.color = 'var(--text-muted)';
        return;
    }

    let nivel = 0;
    if (valor.length >= 8) nivel++;
    if (/[A-Z]/.test(valor)) nivel++;
    if (/[0-9]/.test(valor)) nivel++;
    if (/[^A-Za-z0-9]/.test(valor)) nivel++;

    if (nivel <= 1) {
        strengthMeter.classList.add('fraca');
        strengthText.textContent = 'Segurança: Fraca ⚠️';
        strengthText.style.color = 'var(--color-error)';
    } else if (nivel === 2) {
        strengthMeter.classList.add('razoavel');
        strengthText.textContent = 'Segurança: Razoável ⚖️';
        strengthText.style.color = 'var(--color-warning)';
    } else if (nivel === 3) {
        strengthMeter.classList.add('boa');
        strengthText.textContent = 'Segurança: Boa 👍';
        strengthText.style.color = 'var(--color-info)';
    } else if (nivel === 4) {
        strengthMeter.classList.add('forte');
        strengthText.textContent = 'Segurança: Forte Alta Performance 🔒';
        strengthText.style.color = 'var(--color-success)';
    }
}

// Submissão e Integração de Fluxo de Confirmação (UX Garantida)
form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Roda validação forçada de segurança antes do envio
    const vNome = validarCampo(nome, validarNome);
    const vEmail = validarCampo(email, validarEmail);
    const vSenha = validarCampo(senha, validarSenha);
    const vConfirma = validarCampo(confirmaSenha, validarConfirmaSenha);

    if (vNome && vEmail && vSenha && vConfirma) {
        // Assegura que mensagens de confirmações passadas permaneçam ocultas no início
        successMessage.classList.add('hidden');

        // Estado Visual: Processando/Carregando [cite: 178]
        btnSubmit.disabled = true;
        btnText.textContent = 'Autenticando dados...';
        spinner.classList.remove('hidden');

        // Simula processamento de API remota de 2000ms (2 segundos) [cite: 178]
        setTimeout(() => {
            // Restaura controle do botão [cite: 178]
            btnSubmit.disabled = false;
            btnText.textContent = 'Finalizar Cadastro';
            spinner.classList.add('hidden');
            
            // CRÍTICO: Exibe a confirmação APENAS na finalização bem-sucedida [cite: 178]
            successMessage.classList.remove('hidden');
            
            // Limpa o formulário [cite: 178]
            form.reset();
            
            // Remove as marcações de borda verde para o próximo uso
            [nome, email, senha, confirmaSenha].forEach(input => {
                input.classList.remove('success', 'error');
            });
            strengthMeter.className = 'strength-meter';
            strengthText.textContent = 'Segurança da senha';
            strengthText.style.color = 'var(--text-muted)';
            
        }, 2000);
    }
});