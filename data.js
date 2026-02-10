// Dados dos produtos
const DADOS_PRODUTOS = {
    Drone: {
        modelos: [
            "DJI Agras T100",
            "DJI Agras T70",
            "DJI Agras T50",
            "DJI Agras T40",
            "DJI Agras T25P",
            "DJI Agras T25",
            "DJI Agras T20P",
        ],
        precos: {
            "DJI Agras T25P": 117900.00,
            "DJI Agras T25": 108900.00,
        },
        imagens: {
            "DJI Agras T100": "https://i.imgur.com/csDhfrC.jpg",
            "DJI Agras T70": "https://i.imgur.com/YeSRA0e.jpg",
            "DJI Agras T50": "https://i.imgur.com/Ga5f1DG.jpg",
            "DJI Agras T25": "https://i.imgur.com/CGXHBuC.jpg",
            "DJI Agras T25P": "https://i.imgur.com/CGXHBuC.jpg",
            "default": "https://i.imgur.com/CGXHBuC.jpg"
        }
    },
    Gerador: {
        modelos: [
            "TG15000CXE-XP",
            "TG15000CXE3-XP",
            "TG12000CXNE-XP",
            "TG10000CXE-XP-DR",
        ],
        precos: {},
        imagens: {
            "default": "https://www.modelismobh.com.br/media/catalog/product/cache/7b05caa72633c0af25b9ecabcfdc1732/d/e/design_sem_nome_78_.webp"
        }
    },
    Misturador: {
        modelos: [
            "Misturador Eletrico 120L",
            "Misturador Eletrico 170L",
            "Misturador Eletrico 130L",
            "Misturador Eletrico 200L",
            "Misturador Eletrico 320L"
        ],
        precos: {},
        imagens: {
            "Misturador Eletrico 120L": "https://grupodamek.com.br/wp-content/uploads/2025/04/Tanque-para-Misturador-de-Caldas-3.webp",
            "default": "https://grupodamek.com.br/wp-content/uploads/2025/04/Tanque-para-Misturador-de-Caldas-3.webp"
        }
    }
};

const KITS_DRONE = {
    "DJI Agras T100": [
        "Drone T100",
        "Rádio RC Plus 2",
        "Tanque 100L",
        "3x Baterias DB2160",
        "1x Carregador C10000",
        "Resfriador"
    ],
    "DJI Agras T70": [
        "Drone T70",
        "Rádio RC Plus 2",
        "Tanque 70L",
        "3x Baterias DB1580",
        "1x Carregador C10000",
        "Resfriador"
    ],
    "DJI Agras T50": [
        "Drone T50",
        "Rádio RC Plus 2",
        "Tanque 50L",
        "3x Baterias DB1560",
        "1x Carregador C10000",
        "Resfriador"
    ],
    "DJI Agras T40": [
        "Drone T40",
        "Rádio RC Plus",
        "Tanque 40L",
        "3x Baterias DB1550",
        "1x Carregador C8000"
    ],
    "DJI Agras T25P": [
        "Drone T25P",
        "Rádio RC Plus 2",
        "Tanque 20L",
        "3x Baterias DB800",
        "1x Carregador C8000"
    ],
    "DJI Agras T25": [
        "Drone T25",
        "Rádio RC Plus 2",
        "Tanque 20L",
        "3x Baterias DB800",
        "1x Carregador C8000"
    ],
    "DJI Agras T20P": [
        "Drone T20P",
        "Rádio RC Plus",
        "Tanque 20L",
        "3x Baterias DB800",
        "1x Carregador C8000"
    ]
};

const INFO_TECNICA = {
    "DJI Agras T100": [
        "Tanque 100L",
        "Bomba Alta Vazão",
        "Radar Omnidirecional"
    ],
    "DJI Agras T25P": [
        "Tanque 20L",
        "Visão Noturna",
        "Compacto e Ágil"
    ],
    "DJI Agras T25": [
        "Tanque 20L",
        "Pulverização de Precisão"
    ],
    "default": [
        "Equipamento de alta tecnologia",
        "Garantia oficial",
        "Suporte técnico especializado",
    ],
};