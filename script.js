
const modal = document.getElementById('myModal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');


function openModal(contentId) {
    let title = "";
    let body = "";

    
    switch (contentId) {
        case 'detalhes-amazonia':
            title = "A Amazônia no Centro do Debate";
            body = "A COP 30 terá um foco especial na proteção da Amazônia. As discussões abordarão desmatamento zero, bioeconomia e o papel crucial dos povos indígenas e comunidades tradicionais na conservação.";
            break;
        case 'detalhes-financiamento':
            title = "O Desafio do Financiamento Climático";
            body = "Será debatida a promessa dos países desenvolvidos de mobilizar recursos para ajudar na adaptação e mitigação em países em desenvolvimento. A criação de um novo objetivo financeiro coletivo (NCQG) é central nas negociações.";
            break;
        default:
            title = "Detalhes da Sessão";
            body = "Nenhum conteúdo específico encontrado. Informações em breve.";
    }

    modalTitle.textContent = title;
    modalBody.textContent = body;
    modal.style.display = "block"; 
}


function closeModal() {
    modal.style.display = "none";
}


window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
};


window.openModal = openModal;
window.closeModal = closeModal;


const form = document.getElementById('registro-form');


function validateForm(event) {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const uf = document.getElementById('uf').value;
    const lgpdChecked = document.getElementById('lgpd').checked;
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

    let hasError = false;
    let errorMessage = "Por favor, corrija os seguintes erros:\n";

    if (nome === "") {
        errorMessage += "- O campo Nome é obrigatório.\n";
        hasError = true;
    }

    if (!emailPattern.test(email)) {
        errorMessage += "- Por favor, insira um Email válido.\n";
        hasError = true;
    }

    if (uf === "") { 
        errorMessage += "- Por favor, selecione seu Estado (UF).\n";
        hasError = true;
    }

    if (!lgpdChecked) {
        errorMessage += "- Você deve concordar com os termos de privacidade (LGPD).\n";
        hasError = true;
    }

    if (hasError) {
        event.preventDefault(); 
        alert(errorMessage);
    } else {
        event.preventDefault(); 
        alert("🎉 Cadastro enviado com sucesso!\nObrigado por se registrar para receber notícias da COP 30.");
        form.reset(); 
    }
}

form.addEventListener('submit', validateForm);