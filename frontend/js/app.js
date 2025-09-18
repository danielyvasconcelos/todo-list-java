
// Dados simulados das tarefas
const tarefas = [
    {
        id: 1,
        titulo: "Estudar JavaScript",
        descricao: "Revisar conceitos de DOM e eventos",
        dataPrazo: "2024-01-15",
        prioridade: "alta",
        concluida: false
    },
    {
        id: 2,
        titulo: "Fazer compras",
        descricao: "Comprar ingredientes para o jantar",
        dataPrazo: "2024-01-10",
        prioridade: "media",
        concluida: true
    },
    {
        id: 3,
        titulo: "Exercitar-se",
        descricao: "",
        dataPrazo: "2024-01-12",
        prioridade: "baixa",
        concluida: false
    }
];


function formatarData(dataString) {
    if (!dataString) {
        return { formatada: '', estaAtrasada: false };
    }
    
    const data = new Date(dataString);
    const hoje = new Date();
    
    // Remove as horas para comparar apenas as datas
    hoje.setHours(0, 0, 0, 0);
    data.setHours(0, 0, 0, 0);
    
    const estaAtrasada = data < hoje;
    const formatada = data.toLocaleDateString('pt-BR');
    
    return {
        formatada,
        estaAtrasada
    };
}

function criarHtmlTarefa(tarefa) {
    const infoData = formatarData(tarefa.dataPrazo);
    
    return `
        <div class="task-header">
            <h3 class="task-title">${tarefa.titulo}</h3>
            <span class="prioridade-tarefa prioridade-${tarefa.prioridade}">
                ${tarefa.prioridade}
            </span>
        </div>
        
        ${tarefa.descricao ? 
            `<p class="descricao-tarefa">${tarefa.descricao}</p>` : 
            ''
        }
        
        ${tarefa.dataPrazo ? 
            `<p class="data-prazo ${infoData.estaAtrasada ? 'atrasada' : ''}">
                📅 ${infoData.formatada}
            </p>` : 
            ''
        }
        
        <div class="task-actions">
            <button class="btn-action btn-concluir" data-id="${tarefa.id}">
                ${tarefa.concluida ? '↩️ Reabrir' : '✅ Concluir'}
            </button>
            <button class="btn-action btn-editar" data-id="${tarefa.id}">
                ✏️ Editar
            </button>
            <button class="btn-action btn-excluir" data-id="${tarefa.id}">
                🗑️ Excluir
            </button>
        </div>
    `;
}


function renderizarTarefas() {
    const listaTarefas = document.getElementById('listaTarefas');
    
    // Limpa a lista atual
    listaTarefas.innerHTML = '';
    
    // Cria um item para cada tarefa
    tarefas.forEach(tarefa => {
        const taskItem = document.createElement('li');
        taskItem.className = `task-item ${tarefa.concluida ? 'concluida' : ''}`;
        taskItem.innerHTML = criarHtmlTarefa(tarefa);
        
        listaTarefas.appendChild(taskItem);
    });
}

function iniciarApp() {
    console.log('Lista de Tarefas iniciada');
    renderizarTarefas();
}

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', iniciarApp);