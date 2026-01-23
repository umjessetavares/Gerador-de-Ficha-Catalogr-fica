# Gerador de Ficha Catalográfica (RDA/ABNT)

![Status do Projeto](https://img.shields.io/badge/status-concluído-brightgreen)
![Padrão](https://img.shields.io/badge/norma-RDA%20%2F%20ABNT-blue)
![Segurança](https://img.shields.io/badge/segurança-CSP%20Ready-success)
![PWA](https://img.shields.io/badge/PWA-Ready-orange)

Uma aplicação web progressiva (PWA) de alto desempenho para geração de fichas catalográficas. Esta ferramenta foi atualizada para suportar o padrão internacional **RDA (Resource Description and Access)** e a **ABNT NBR 12899**, oferecendo um fluxo de trabalho profissional para bibliotecários e editores.

## 🌟 Funcionalidades Principais

* **Padrão RDA & ISBD:** Suporte completo para responsabilidade compartilhada (tradutores, organizadores, ilustradores e prefaciadores) com pontuação automática.
* **Segurança Robusta (CSP):** Implementação de *Content Security Policy* para proteção contra ataques de injeção e XSS.
* **Cutter-Sanborn Automático:** Cálculo instantâneo do código Cutter baseado no sobrenome do autor e título da obra.
* **Descrição Física Avançada:** Campos para dimensões (altura), material de suporte (E-book, impresso) e tratamento de títulos originais para traduções.
* **Exportação em PDF Vetorial:** Documentos gerados no tamanho oficial (12,5cm x 7,5cm) prontos para impressão via biblioteca `jsPDF`.
* **PWA & Offline-First:** Funciona sem conexão à internet e pode ser instalado como aplicativo no desktop ou mobile.
* **Interface Adaptável:** Suporte a Modo Escuro (Dark Mode) com persistência de preferência.

## 🛡️ Segurança e Performance

O projeto foi refatorado para seguir as melhores práticas de desenvolvimento moderno:
* **CSP:** Restrição de execução de scripts para fontes confiáveis, garantindo a integridade dos dados.
* **Código Limpo:** Lógica de manipulação de strings otimizada com *Template Literals* e processamento de arrays, eliminando redundâncias de `if/else`.
* **Dom Isolation:** Uso de `textContent` em vez de `innerHTML` para prevenir vulnerabilidades.

## 🛠️ Tecnologias Utilizadas

* **Frontend:** HTML5, CSS3 (Custom Properties) e JavaScript (ES6+).
* **PDF Engine:** [jsPDF](https://github.com/parallax/jsPDF).
* **PWA:** Service Workers para cache estratégico e `manifest.json`.

## 📂 Estrutura do Projeto

```text
/
├── index.html           # Estrutura com políticas CSP e formulário RDA
├── style.css            # Layout responsivo e estilização da ficha
├── app.js               # Core: Lógica de catalogação, Cutter e PDF
├── jspdf.umd.min.js     # Dependência local para geração de documentos
├── service-worker.js    # Gerenciamento de cache e modo offline
├── manifest.json        # Configuração de instalação do aplicativo
└── icons/               # Identidade visual (192px, 512px)
