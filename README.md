# Manutenção — (Linhagem SPARK)

Sistema de gestão de ordens de serviço para assistência técnica de computadores, projetado para controlar todo o fluxo desde a recepção do equipamento até a entrega ao cliente, com rastreamento completo de status, diagnósticos técnicos e relatórios detalhados.

## Stack

### Frontend
- **HTML5** - Estrutura semântica da interface
- **CSS3** - Estilização com variáveis CSS e suporte a tema escuro
- **JavaScript (Vanilla ES6+)** - Lógica de aplicação sem frameworks

### Banco de Dados
- **LocalStorage** - Persistência de dados local (Local-First Architecture)

### Bibliotecas e Ferramentas
- Nenhuma dependência externa
- Compressão automática de imagens via Canvas API
- Exportação CSV nativa
- Impressão via browser

## Funcionalidades

### Recepção
- Registro de entrada de equipamentos com dados do cliente e equipamento
- Upload de fotos do estado físico (com compressão automática)
- Geração automática de número de OS (Ordem de Serviço)
- Visualização de lista de computadores recebidos com filtros
- Alerta de equipamentos prontos para entrega
- Confirmação de entrega ao cliente

### Laboratório
- Gestão de diagnósticos técnicos
- Atribuição de técnico responsável
- Controle de status do equipamento
- Emissão de comprovante de entrega com assinaturas
- Exclusão de ordens de serviço

### Relatório
- Dashboard com resumo por status
- Tabela completa de todas as ordens de serviço
- Busca por qualquer campo
- Filtros por status
- Impressão de relatório completo
- Exportação para CSV

### Recursos Gerais
- Suporte a tema claro/escuro automático
- Interface responsiva
- Persistência local de dados (offline-first)
- Proteção contra perda de dados
- Sanitização contra XSS

## Como Rodar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Nenhum servidor ou instalação necessária

### Passos

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd manutencao
   ```

2. **Abra o projeto**
   - Basta abrir o arquivo `index.html` diretamente no navegador
   - Ou use um servidor local (opcional):
     ```bash
     # Python 3
     python -m http.server 8000
     # Node.js (com npx)
     npx serve
     ```
   - Acesse `http://localhost:8000`

3. **Uso**
   - O sistema funciona completamente offline
   - Dados são salvos automaticamente no LocalStorage do navegador
   - Para limpar dados, use o botão de exclusão ou limpe o LocalStorage
