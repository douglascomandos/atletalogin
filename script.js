// Banco de dados em LocalStorage (Inicia vazio se não houver dados)
let atletas = JSON.parse(localStorage.getItem('sys_atletas_v4')) || [];

// Aguarda o DOM carregar para evitar erro de "null" nos seletores
document.addEventListener('DOMContentLoaded', () => {
    
    // Seletores Principais
    const navBtns = document.querySelectorAll('.nav-btn');
    const secCadastro = document.getElementById('sec-cadastro');
    const secLista = document.getElementById('sec-lista');
    const formAtleta = document.getElementById('cadastroAtleta');
    const corpoTabela = document.getElementById('corpoTabela');
    const logoutBtn = document.getElementById('logoutBtn');

    // --- Navegação (Pills) ---
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;

            // Estética dos botões
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Alternar visualização
            if(target === 'cadastro') {
                if(secCadastro) secCadastro.hidden = false;
                if(secLista) secLista.hidden = true;
            } else {
                if(secCadastro) secCadastro.hidden = true;
                if(secLista) secLista.hidden = false;
                renderizarTabela();
            }
        });
    });

    // --- Logout ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if(confirm("Deseja sair do sistema?")) {
                window.location.href = "login.html";
            }
        });
    }

    // --- Cadastro de Atleta ---
    if (formAtleta) {
        formAtleta.addEventListener('submit', (e) => {
            e.preventDefault();

            const novoAtleta = {
                id: Date.now(),
                nome: document.getElementById('nome').value,
                modalidade: document.getElementById('modalidade').value,
                nivel: document.getElementById('nivelAtleta').value,
                peso: document.getElementById('peso').value,
                altura: document.getElementById('altura').value,
                sangue: document.getElementById('tiposanguineo').value
            };

            atletas.push(novoAtleta);
            localStorage.setItem('sys_atletas_v4', JSON.stringify(atletas));
            
            formAtleta.reset();
            alert("Atleta registrado com sucesso!");
            
            // Ir para a lista automaticamente clicando no botão da aba
            const btnLista = document.querySelector('[data-tab="lista"]');
            if(btnLista) btnLista.click();
        });
    }

    // --- Renderizar Tabela --
    function renderizarTabela() {
        if (!corpoTabela) return;
        corpoTabela.innerHTML = "";

        if (atletas.length === 0) {
            corpoTabela.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 40px; color: #94a3b8;">Nenhum atleta cadastrado.</td></tr>`;
            return;
        }

        atletas.forEach(atleta => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${atleta.nome}</strong></td>
                <td><small>${atleta.modalidade}</small></td>
                <td><span style="font-size: 0.8rem; color: #64748b;">${atleta.nivel}</span></td>
                <td>${atleta.peso}kg / ${atleta.altura}m</td>
                <td><span class="sangue-tag">${atleta.sangue}</span></td>
                <td>
                    <button class="btn-del" onclick="excluirAtleta(${atleta.id})">🗑️</button>
                </td>
            `;
            corpoTabela.appendChild(tr);
        });
    }

    // --- Excluir Atleta (Exposto ao Window para funcionar no onclick do HTML) ---
    window.excluirAtleta = function(id) {
        if(confirm("Confirmar exclusão definitiva?")) {
            atletas = atletas.filter(a => a.id !== id);
            localStorage.setItem('sys_atletas_v4', JSON.stringify(atletas));
            renderizarTabela();
        }
    };

    // Inicializa a tabela na primeira carga
    renderizarTabela();
});