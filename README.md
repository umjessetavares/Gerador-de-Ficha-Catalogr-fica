# Gerador de Ficha Catalográfica

![Status do Projeto](https://img.shields.io/badge/status-concluído-brightgreen)
![Licença](https://img.shields.io/badge/license-MIT-blue)
![PWA](https://img.shields.io/badge/PWA-Ready-orange)

Uma aplicação web progressiva (PWA) leve e offline para geração automática de fichas catalográficas seguindo as normas da **ABNT (NBR 12899)** e regras de catalogação **AACR2**. Desenvolvido para auxiliar bibliotecários, estudantes e editores na criação rápida de fichas padronizadas.

## Funcionalidades

* **Padrão ABNT Rigoroso:** Layout exato de 12,5cm x 7,5cm com margens e indentação (segunda linha recuada) corretas.
* **Gerador de Cutter Automático:** Algoritmo heurístico integrado para calcular o código Cutter-Sanborn (Sobrenome + Título) instantaneamente.
* **Visualização em Tempo Real:** Pré-visualização da ficha conforme os dados são digitados.
* **Exportação PDF Vetorial:** Gera um arquivo PDF pronto para impressão em alta qualidade usando a biblioteca `jsPDF`.
* **PWA & Offline-First:** Pode ser instalado no computador ou celular e funciona sem internet.
* **Modo Escuro:** Interface adaptável com tema claro e escuro.
* **Validação CRB:** Campo específico para Nome e Registro do Bibliotecário (obrigatório para validação legal da ficha).

## Tecnologias Utilizadas

* **HTML5 & CSS3:** Estrutura semântica e estilização responsiva (Grid/Flexbox).
* **JavaScript (ES6+):** Lógica de formatação, manipulação do DOM e Service Workers.
* **[jsPDF](https://github.com/parallax/jsPDF):** Biblioteca para geração de documentos PDF no lado do cliente.
* **PWA (Service Workers):** Estratégia de cache para funcionamento offline.

## Estrutura do Projeto

```text
/
├── index.html           # Estrutura e Interface
├── style.css            # Estilos e Layout da Ficha
├── app.js               # Lógica, Gerador Cutter e PDF
├── jspdf.umd.min.js     # Biblioteca PDF (Dependência local)
├── service-worker.js    # Cache e Lógica Offline
├── manifest.json        # Configuração de Instalação PWA
└── icons/               # Ícones do aplicativo (192px, 512px)
