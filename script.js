/* ============================= */
/* CONTROLE DE TELAS */
/* ============================= */

const telaItens = document.querySelector('.tela-itens');
const telaFormulario = document.getElementById('tab-form');

const btnProximo = document.getElementById('proximo');
const btnVoltar = document.getElementById('voltar');
const btnGerar = document.getElementById('btn-gerar');

// Elementos da Navbar
const navTabSwitcher = document.getElementById('nav-tab-switcher');
const navBtnForm = document.getElementById('nav-btn-form');
const navBtnPreview = document.getElementById('nav-btn-preview');
const navBtnSavePdf = document.getElementById('nav-btn-save-pdf');


// Controle de tela atual
let telaAtual = 1;

/* ============================= */
/* ESTADO DO SISTEMA */
/* ============================= */

const selecao = {
    drone: null,
    gerador: null,
    misturador: null
};

const DADOS_UI = {
    drone: { select: 'select-drone', img: 'img-drone', preco: 'preco-drone', key: 'Drone' },
    gerador: { select: 'select-gerador', img: 'img-gerador', preco: 'preco-gerador', key: 'Gerador' },
    misturador: { select: 'select-misturador', img: 'img-misturador', preco: 'preco-misturador', key: 'Misturador' }
};

/* ============================= */
/* INICIALIZAÇÃO */
/* ============================= */

const STATES = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

const VENDEDORES_CONTATOS = {
    "Brenda Melo": "33 9937-4699",
    "Gabriela Pacheco": "33 9972-3819",
    "João Pedro": "35 9768-889",
    "Luiz Henrique": "33 9944-5498",
    "Marcello Lima": "28 99999-9804",
    "Marcelus": "33 8817-0232",
    "Mariana Lopes": "33 9986-0822",
    "Rogério Júnior": "33 9926-8869",
    "Ronald Araujo": "33 9924-3129",
    "Salvador Carvalho": "33 9975-5699",
    "Victor Franklin": "33 99855-4938",
};

document.addEventListener('DOMContentLoaded', () => {
    inicializarSeletores();
    popularEstados();
    inicializarAutoPreenchimentoVendedor();
});

function inicializarAutoPreenchimentoVendedor() {
    const inputVendedor = document.getElementById('vendedor');
    const inputTelefone = document.getElementById('vendedor-telefone');
    const datalist = document.getElementById('vendedores-lista');

    // Popular datalist se existir
    if (datalist) {
        datalist.innerHTML = '';
        Object.keys(VENDEDORES_CONTATOS).forEach(nome => {
            const option = document.createElement('option');
            option.value = nome;
            datalist.appendChild(option);
        });
    }

    if (inputVendedor && inputTelefone) {
        // Adicionar atributo list se o datalist existir
        if (datalist) inputVendedor.setAttribute('list', 'vendedores-lista');

        inputVendedor.addEventListener('input', (e) => {
            const digitado = e.target.value.trim().toLowerCase();
            if (digitado.length === 0) {
                inputTelefone.value = '';
                return;
            }

            // Procurar por um vendedor que comece com o texto digitado
            const nomeVendedor = Object.keys(VENDEDORES_CONTATOS).find(nome =>
                nome.toLowerCase().startsWith(digitado)
            );

            if (nomeVendedor) {
                // Se for um match exato (ou o usuário selecionou da lista)
                if (nomeVendedor.toLowerCase() === digitado) {
                    inputTelefone.value = VENDEDORES_CONTATOS[nomeVendedor];
                }
                // Se o usuário digitou apenas o primeiro nome e temos um match único
                else if (digitado.split(' ').length === 1) {
                    // Opcional: só preencher se for o primeiro nome exato de alguém
                    const firstName = nomeVendedor.split(' ')[0].toLowerCase();
                    if (firstName === digitado) {
                        inputTelefone.value = VENDEDORES_CONTATOS[nomeVendedor];
                    }
                }
            }
        });
    }
}

function popularEstados() {
    const select = document.getElementById('estado');
    if (select) {
        STATES.forEach(s => {
            const option = document.createElement('option');
            option.value = s;
            option.textContent = s;
            select.appendChild(option);
        });
    }
}

function inicializarSeletores() {
    Object.keys(DADOS_UI).forEach(categoria => {
        const config = DADOS_UI[categoria];
        const select = document.getElementById(config.select);
        const dados = DADOS_PRODUTOS[config.key];

        // Popular Select
        dados.modelos.forEach(modelo => {
            const option = document.createElement('option');
            option.value = modelo;
            option.textContent = modelo;
            select.appendChild(option);
        });

        // Imagem Inicial (Padrão)
        atualizarVisualItem(categoria, '');

        // Evento de Mudança
        select.addEventListener('change', (e) => {
            const modelo = e.target.value;
            selecao[categoria] = modelo || null;
            atualizarVisualItem(categoria, modelo);
            atualizarResumo();
            verificarEstadoBotao();
            calcularValoresPagamento();
        });
    });
    // Initial state for summary and button
    atualizarResumo();
    verificarEstadoBotao();
    calcularValoresPagamento();
}

function atualizarVisualItem(categoria, modelo) {
    const config = DADOS_UI[categoria];
    const imgElement = document.getElementById(config.img);
    const precoElement = document.getElementById(config.preco);
    const dados = DADOS_PRODUTOS[config.key];

    // Atualizar Imagem
    const url = modelo ? (dados.imagens[modelo] || dados.imagens['default']) : dados.imagens['default'];
    imgElement.src = url;

    // Opacidade se não selecionado
    imgElement.style.opacity = modelo ? '1' : '0.4';

    // Atualizar Preço
    if (modelo && dados.precos[modelo]) {
        const valor = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(dados.precos[modelo]);
        precoElement.textContent = valor;
    } else if (modelo) {
        precoElement.textContent = 'Preço a definir';
    } else {
        precoElement.textContent = '';
    }
}

function atualizarResumo() {
    const resumoContainer = document.getElementById('resumo-selecao');
    const txtDrone = document.getElementById('resumo-drone');
    const txtGerador = document.getElementById('resumo-gerador');
    const txtMisturador = document.getElementById('resumo-misturador');

    txtDrone.textContent = selecao.drone || '-';
    txtGerador.textContent = selecao.gerador || '-';
    txtMisturador.textContent = selecao.misturador || '-';

    if (selecao.drone || selecao.gerador || selecao.misturador) {
        resumoContainer.classList.remove('opacity-0');
    } else {
        resumoContainer.classList.add('opacity-0');
    }
}

function verificarEstadoBotao() {
    // Habilitar proximo apenas se drone estiver selecionado
    if (selecao.drone) {
        btnProximo.disabled = false;
        btnProximo.classList.remove('opacity-50', 'cursor-not-allowed');
    } else {
        btnProximo.disabled = true;
        btnProximo.classList.add('opacity-50', 'cursor-not-allowed');
    }
}

/* ============================= */
/* NAVEGAÇÃO */
/* ============================= */
btnProximo.onclick = () => {
    telaItens.classList.add('hidden');
    telaFormulario.classList.remove('hidden');
    if (navTabSwitcher) navTabSwitcher.classList.remove('hidden');
    atualizarStepper(2);
    window.scrollTo(0, 0);
};

btnVoltar.onclick = () => {
    telaFormulario.classList.add('hidden');
    telaItens.classList.remove('hidden');
    if (navTabSwitcher) navTabSwitcher.classList.add('hidden');
    atualizarStepper(1);
    window.scrollTo(0, 0);
};

// Botão Gerar Orçamento
btnGerar.onclick = () => {
    gerarOrcamento();
};

// Botões da tela de orçamento
const btnVoltarEditar = document.getElementById('btn-voltar-editar');


if (btnVoltarEditar) {
    btnVoltarEditar.onclick = () => {
        document.getElementById('tela-orcamento').classList.add('hidden');
        telaFormulario.classList.remove('hidden');
        atualizarStepper(2);
        window.scrollTo(0, 0);
    };
}




if (navBtnSavePdf) {
    navBtnSavePdf.onclick = () => {
        window.print();
    };
}

if (navBtnForm) {
    navBtnForm.onclick = () => {
        document.getElementById('tela-orcamento').classList.add('hidden');
        telaFormulario.classList.remove('hidden');
        atualizarStepper(2);
    };
}

if (navBtnPreview) {
    navBtnPreview.onclick = () => {
        if (!telaFormulario.classList.contains('hidden')) {
            gerarOrcamento();
        } else {
            telaFormulario.classList.add('hidden');
            document.getElementById('tela-orcamento').classList.remove('hidden');
            atualizarStepper(3);
        }
    };
}

function atualizarStepper(passo) {
    const steps = document.querySelectorAll('.stepper-circle');
    const lines = document.querySelectorAll('.stepper-line');

    steps.forEach((step, index) => {
        if (index + 1 <= passo) {
            step.classList.add('bg-green-600', 'text-white', 'border-green-600');
            step.classList.remove('bg-white', 'text-slate-400', 'border-slate-200');
        } else {
            step.classList.remove('bg-green-600', 'text-white', 'border-green-600');
            step.classList.add('bg-white', 'text-slate-400', 'border-slate-200');
        }
    });

    lines.forEach((line, index) => {
        if (index + 1 < passo) {
            line.classList.add('bg-green-600');
            line.classList.remove('bg-green-200');
        } else {
            line.classList.remove('bg-green-600');
            line.classList.add('bg-green-200');
        }
    });
}

/* ============================= */
/* CÁLCULO DE VALORES E PAGAMENTO */
/* ============================= */

function calcularValoresPagamento() {
    // Calcular valor total dos itens selecionados
    let valorTotal = 0;

    // Somar preços de cada categoria selecionada
    Object.keys(selecao).forEach(categoria => {
        const modelo = selecao[categoria];
        if (modelo) {
            const config = DADOS_UI[categoria];
            const dados = DADOS_PRODUTOS[config.key];
            const preco = dados.precos[modelo];
            if (preco) {
                valorTotal += preco;
            }
        }
    });

    // Atualizar campo de valor à vista
    const inputValorAvista = document.getElementById('valor-avista');
    if (inputValorAvista) {
        inputValorAvista.value = valorTotal.toFixed(2);
    }

    // Calcular valor a prazo (7.5% de acréscimo)
    const valorPrazo = valorTotal * 1.075;
    const inputValorPrazo = document.getElementById('valor-prazo');
    if (inputValorPrazo) {
        inputValorPrazo.value = valorPrazo.toFixed(2);
    }

    // Formatar valores em moeda brasileira
    const formatarMoeda = (valor) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    };

    // Calcular Opção 1: Entrada 50% + 12x
    const entrada1 = valorPrazo * 0.5;
    const parcela1 = (valorPrazo - entrada1) / 12;
    const textoOpcao1 = `Entrada de ${formatarMoeda(entrada1)} + 12x de ${formatarMoeda(parcela1)}`;

    const inputOpcao1 = document.getElementById('opcao-pagamento-1');
    if (inputOpcao1) {
        inputOpcao1.value = textoOpcao1;
    }

    // Calcular Opção 2: Entrada 20% + 6x
    const entrada2 = valorPrazo * 0.2;
    const parcela2 = (valorPrazo - entrada2) / 6;
    const textoOpcao2 = `Entrada de ${formatarMoeda(entrada2)} + 6x de ${formatarMoeda(parcela2)}`;

    const inputOpcao2 = document.getElementById('opcao-pagamento-2');
    if (inputOpcao2) {
        inputOpcao2.value = textoOpcao2;
    }
}

/* ============================= */
/* GERAÇÃO DO ORÇAMENTO */
/* ============================= */

function gerarOrcamento() {
    // Coletar dados do formulário
    const vendedorNome = document.getElementById('vendedor').value;
    const vendedorTelefone = document.getElementById('vendedor-telefone').value;
    const clienteNome = document.getElementById('cliente').value;
    const clienteDocumento = document.getElementById('cliente-documento').value;
    const clienteTelefone = document.getElementById('cliente-telefone').value;
    const clienteEndereco = document.getElementById('cliente-endereco').value;
    const cidade = document.getElementById('cidade').value;
    const estado = document.getElementById('estado').value;
    const opcaoPagamento3 = document.getElementById('opcao-pagamento-3').value;

    // Gerar número e data do orçamento
    const numeroOrcamento = `ORC-${Math.floor(1000 + Math.random() * 9000)}`;
    const dataOrcamento = new Date().toLocaleDateString('pt-BR');

    // Preencher dados básicos
    document.getElementById('prev-numero-orcamento').textContent = numeroOrcamento;
    document.getElementById('prev-data-orcamento').textContent = dataOrcamento;

    // Preencher dados do cliente
    document.getElementById('prev-cliente-nome').textContent = clienteNome || '---';
    document.getElementById('prev-cliente-documento').textContent = clienteDocumento || '---';
    document.getElementById('prev-cliente-telefone').textContent = clienteTelefone || '---';
    document.getElementById('prev-cliente-endereco').textContent = clienteEndereco || '---';
    document.getElementById('prev-cliente-local').textContent = cidade && estado ? `${cidade} - ${estado}` : '---';

    // Preencher dados do vendedor
    document.getElementById('prev-vendedor-nome').textContent = vendedorNome || '---';
    document.getElementById('prev-vendedor-telefone').textContent = vendedorTelefone || '---';

    // Preencher dados do drone
    const droneModelo = selecao.drone;
    if (droneModelo) {
        document.getElementById('prev-drone-nome').textContent = droneModelo;

        // Imagem do drone
        const droneImagem = DADOS_PRODUTOS.Drone.imagens[droneModelo] || DADOS_PRODUTOS.Drone.imagens['default'];
        document.getElementById('prev-drone-imagem').src = droneImagem;

        // Kit Padrão do Equipamento (substituindo Info Técnica)
        const kitMainContainer = document.getElementById('prev-kit-main-container');
        if (kitMainContainer) {
            const kit = KITS_DRONE[droneModelo] || [];
            kitMainContainer.innerHTML = '';
            kit.forEach(item => {
                const div = document.createElement('div');
                div.className = 'flex items-start gap-2 border-b border-slate-100 pb-1 last:border-0';
                div.innerHTML = `
                <i data-lucide="check" class="w-3.5 h-3.5 text-green-600 mt-0.5 shrink-0"></i>
                <span class="text-xs text-slate-600 font-medium">${item}</span>
            `;
                kitMainContainer.appendChild(div);
            });
        }

    }

    // Acessórios e Itens (Kit, Gerador, Misturador)
    const itensContainer = document.getElementById('prev-itens-container');
    if (itensContainer) {
        itensContainer.innerHTML = ''; // Limpa container



        // 2. Gerador
        if (selecao.gerador) {
            const divGerador = document.createElement('div');
            divGerador.className = 'bg-white rounded-xl p-2 border border-slate-200 shadow-sm col-span-1 flex flex-col justify-center hover:border-orange-200 transition-colors';
            divGerador.innerHTML = `
                    <div class="flex items-center gap-2 mb-1">
                        <div class="p-1 bg-orange-50 rounded-md border border-orange-100">
                            <i data-lucide="zap" class="w-4 h-4 text-orange-600"></i>
                        </div>
                        <h5 class="font-bold text-slate-700 text-base">Gerador Incluso</h5>
                    </div>
                    <p class="text-sm text-slate-500 font-medium pl-8">${selecao.gerador}</p>
                `;
            itensContainer.appendChild(divGerador);
        }

        // 3. Misturador
        if (selecao.misturador) {
            const divMisturador = document.createElement('div');
            divMisturador.className = 'bg-white rounded-xl p-2 border border-slate-200 shadow-sm col-span-1 flex flex-col justify-center hover:border-green-200 transition-colors';
            divMisturador.innerHTML = `
                    <div class="flex items-center gap-2 mb-1">
                        <div class="p-1 bg-green-50 rounded-md border border-green-100">
                            <i data-lucide="refresh-cw" class="w-4 h-4 text-green-600"></i>
                        </div>
                        <h5 class="font-bold text-slate-700 text-base">Misturador Incluso</h5>
                    </div>
                    <p class="text-sm text-slate-500 font-medium pl-8">${selecao.misturador}</p>
                `;
            itensContainer.appendChild(divMisturador);
        }
    }

    // Condições de pagamento
    const opcao1 = document.getElementById('opcao-pagamento-1').value;
    const opcao2 = document.getElementById('opcao-pagamento-2').value;

    document.getElementById('prev-pagamento-1').textContent = opcao1 || '---';
    document.getElementById('prev-pagamento-2').textContent = opcao2 || '---';

    // Opção 3 (opcional)
    const linha3 = document.getElementById('prev-pagamento-3-line');
    if (opcaoPagamento3 && opcaoPagamento3.trim() !== '') {
        document.getElementById('prev-pagamento-3').textContent = opcaoPagamento3;
        linha3.classList.remove('hidden');
    } else {
        linha3.classList.add('hidden');
    }

    // Valor total
    const valorAvista = document.getElementById('valor-avista').value;
    const formatarMoeda = (valor) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    };
    document.getElementById('prev-valor-total').textContent = formatarMoeda(parseFloat(valorAvista) || 0);

    // Atualizar ícones do Lucide
    if (window.lucide) window.lucide.createIcons();

    // Mostrar tela de orçamento
    telaFormulario.classList.add('hidden');
    document.getElementById('tela-orcamento').classList.remove('hidden');
    atualizarStepper(3);
    window.scrollTo(0, 0);
}