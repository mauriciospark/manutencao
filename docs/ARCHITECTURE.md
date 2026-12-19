# Arquitetura do Sistema

## Design Arquitetural

O sistema adota uma arquitetura **Local-First** com padrão **SPA (Single Page Application)**, onde toda a lógica roda no navegador do cliente sem dependência de servidores backend.

### Princípios Arquiteturais

1. **Local-First Architecture**
   - Dados persistem exclusivamente no LocalStorage do navegador
   - Aplicação funciona completamente offline
   - Zero latência de rede
   - Propriedade total dos dados pelo usuário

2. **Vanilla JavaScript (Zero-Dependency)**
   - Sem frameworks (React, Vue, Angular)
   - Sem bibliotecas externas
   - Código autocontido em arquivo único
   - Máxima performance e mínima superfície de ataque

3. **Componentização Funcional**
   - Funções puras para renderização de UI
   - Separação entre dados e apresentação
   - Reutilização de lógica entre diferentes views

## Justificativa das Escolhas Técnicas

### Por que LocalStorage em vez de Banco de Dados?

**Vantagens:**

- **Privacidade**: Dados nunca saem do dispositivo do usuário
- **Simplicidade**: Zero configuração de infraestrutura
- **Portabilidade**: Arquivo único que roda em qualquer lugar
- **Custo**: Sem gastos com servidores ou bancos gerenciados

**Limitações mitigadas:**

- Capacidade limitada (~5-10MB) → Compressão de imagens
- Single-browser → Uso típico em único dispositivo
- Sem compartilhamento → Futuro: arquivo de backup JSON

### Por que Vanilla JavaScript?

**Vantagens:**

- **Performance**: Zero overhead de abstração
- **Compreensibilidade**: Código legível por qualquer desenvolvedor
- **Manutenibilidade**: Sem atualizações de dependências que quebram o código
- **Educação**: Código serve como exemplo de boas práticas

### Por que HTML/CSS/JS puro?

**Vantagens:**

- **Universalidade**: Rota em qualquer navegador moderno
- **Build-zero**: Sem processo de compilação ou bundling
- **Debugging**: Ferramentas nativas do navegador
- **Deploy**: Basta abrir o arquivo HTML

## Fluxo de Dados

### 1. Inicialização

```
Carregar Página
    ↓
carregar() - Lê dados do LocalStorage
    ↓
Valida e corrige dados (adiciona numeração se faltar)
    ↓
renderRec() - Renderiza view inicial
```

### 2. Registro de Ordem de Serviço (Recepção)

```
Usuário preenche formulário
    ↓
Upload de fotos
    ↓
reduzir() - Comprime imagens via Canvas (max 800px, 70% JPEG)
    ↓
prever() - Exibe preview das imagens
    ↓
salvarRec() - Cria objeto OS
    ├── Gera ID único (timestamp base36)
    ├── Gera número sequencial (proximoNum())
    ├── Armazena fotos comprimidas em base64
    └── Define status inicial = "Recebido"
    ↓
gravar() - Salva array completo no LocalStorage
    ↓
renderRec() - Atualiza UI
```

### 3. Atualização de Status (Laboratório)

```
Usuário altera técnico, diagnóstico ou status
    ↓
salvarLab(id) - Busca OS por ID
    ├── Valida: status "Já pode entregar" requer técnico e diagnóstico
    ├── Se status = "Já pode entregar", registra prontoEm
    └── Se não, remove prontoEm
    ↓
gravar() - Persiste alterações
    ↓
renderLab() + renderProntos() - Atualiza views
```

### 4. Entrega ao Cliente

```
Usuário clica "Cliente já recebeu"
    ↓
entregar(id) - Confirmação
    ├── Muda status para "Entregue ao cliente"
    └── Registra entregueEm (timestamp)
    ↓
gravar() - Persiste
    ↓
renderRec() - Atualiza UI
```

### 5. Relatórios

```
renderRel() - Filtra dados
    ├── Aplica busca textual em todos os campos
    ├── Aplica filtro por status
    └── Ordena por número
    ↓
tabelaHtml() - Gera HTML da tabela
    ↓
imprimirRel() - Injeta em div #print e chama window.print()
    ↓
csv() - Gera CSV com BOM UTF-8 e download
```

## Estrutura de Dados

### Objeto de Ordem de Serviço

```javascript
{
  id: string,           // Timestamp em base36 (único)
  num: number,          // Número sequencial da OS
  criado: string,       // ISO timestamp de criação
  nome: string,         // Nome do cliente
  tel: string,          // Telefone
  email: string,        // E-mail (opcional)
  marca: string,        // Marca do equipamento
  modelo: string,       // Modelo
  serie: string,        // Número de série
  atend: string,        // Atendente que recebeu
  fotos: string[],      // Array de base64 (imagens comprimidas)
  status: string,       // "Recebido" | "Em processo" | "Já pode entregar" | "Entregue ao cliente"
  diag: string,         // Diagnóstico técnico
  tecnico: string,      // Técnico responsável
  prontoEm: string,     // ISO timestamp quando ficou pronto
  entregueEm: string    // ISO timestamp da entrega
}
```

### Estrutura no LocalStorage

- `manutencao_os_v1`: Array completo de objetos OS
- `manutencao_os_v1_seq`: Último número de OS usado

## Segurança

### Proteções Implementadas

1. **Sanitização XSS**
   - Função `esc()` escapa caracteres HTML em toda renderização
   - Previne injeção de scripts via campos de usuário

2. **Validação de Entrada**
   - Campos obrigatórios marcados com `required`
   - Validação de email via `type="email"`
   - Validação de telefone via `type="tel"`

3. **Proteção contra Perda de Dados**
   - `gravar()` retorna false em caso de erro
   - Backup dos dados antes de modificação crítica
   - Rollback automático em falha de persistência

4. **Privacidade**
   - Zero envio de dados para servidores
   - Zero cookies ou rastreamento
   - Dados acessíveis apenas no mesmo browser/domain
