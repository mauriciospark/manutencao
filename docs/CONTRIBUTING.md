# Guia de Contribuição

Este documento estabelece as diretrizes para contribuir com o projeto **Manutenção**. Siga estas práticas para manter a qualidade e consistência do código.

## Padrões de Código

### JavaScript

- **Indentação**: 2 espaços (sem tabs)
- **Nomenclatura**:
  - Variáveis e funções: `camelCase`
  - Constantes: `UPPER_SNAKE_CASE`
  - IDs DOM: `kebab-case` (no HTML), acessados via `$(id)`
- **Funções**: Use arrow functions para callbacks, funções nomeadas para lógica principal
- **Comentários**: Comente apenas o "porquê", não o "o quê"
- **Sanitização**: Sempre use `esc()` ao renderizar dados do usuário no HTML

### CSS

- **Indentação**: Sem indentação (estilo compacto em uma linha quando possível)
- **Nomenclatura**:
  - Classes: `kebab-case`
  - Variáveis CSS: `--kebab-case`
- **Organização**:
  1. Variáveis CSS (`:root`)
  2. Reset e estilos globais
  3. Layout (`header`, `main`)
  4. Componentes (`.card`, `.btn`, etc.)
  5. Responsividade (`@media`)
  6. Print (`@media print`)

### HTML

- **Indentação**: 1 espaço (não tabs)
- **Atributos**: `kebab-case`
- **IDs**: Use prefixos descritivos (ex: `tR`, `tL`, `tP` para tabs)
- **Acessibilidade**: Sempre inclua `alt` em imagens, `label` em inputs

## Processo de Contribuição

### 1. Branches

**Padrão de nomenclatura:**

- `feature/nome-da-feature` - Novas funcionalidades
- `fix/descricao-do-bug` - Correções de bugs
- `refactor/descricao` - Refatorações
- `docs/atualizacao` - Atualizações de documentação

**Regras:**

- Nunca commit diretamente em `main`
- Mantenha branches pequenos e focados
- Atualize seu branch com `main` antes de abrir PR

### 2. Commits

**Formato de mensagem:**

```
tipo: descrição curta

Detalhes opcionais
```

**Tipos permitidos:**

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `refactor`: Refatoração (sem mudança de comportamento)
- `style`: Formatação/código style
- `docs`: Documentação
- `test`: Testes
- `chore`: Tarefas de build/config

**Exemplos:**

```
feat: adicionar campo de valor do serviço

Inclui validação para valores positivos e formatação em BRL
```

```
fix: corrigir bug na compressão de imagens PNG

Canvas estava falhando para imagens com canal alfa
```

### 3. Validações Obrigatórias

Antes de submeter uma PR, verifique:

- [ ] Código segue os padrões de estilo acima
- [ ] Todas as funções JS foram testadas manualmente
- [ ] UI funciona em Chrome, Firefox e Edge
- [ ] Tema escuro funciona corretamente
- [ ] Impressão (Print) gera layout adequado
- [ ] Sanitização XSS aplicada em toda renderização
- [ ] Sem `console.log()` em código de produção
- [ ] Cabeçalho de copyright presente em arquivos modificados
- [ ] README atualizado se funcionalidade nova foi adicionada

### 4. Code Review

**Ao revisar:**

- Verifique conformidade com padrões de código
- Teste a funcionalidade manualmente
- Valide segurança (XSS, validação de entrada)
- Confirme performance (sem degradação perceptível)
- Verifique acessibilidade básica

**Ao ser revisado:**

- Responda a todos os comentários
- Aplique mudanças solicitadas ou explique discordância
- Mantenha histórico de commits limpo (use `rebase` se necessário)

## Diretrizes Específicas

### Adicionando Novos Campos

1. Atualize estrutura de dados em `script.js`
2. Adicione validação se necessário
3. Inclua em `COLS` para relatórios
4. Atualize `renderRec()`, `renderLab()` e `salvarRec()`
5. Teste persistência no LocalStorage

### Modificando CSS

1. Mantenha compatibilidade com tema escuro
2. Teste em mobile (viewport < 600px)
3. Verifique layout de impressão
4. Use variáveis CSS quando possível

### Adicionando Funcionalidades

1. Considere impacto no LocalStorage (limite ~5-10MB)
2. Mantenha arquitetura Local-First
3. Zero dependências externas
4. Preserve simplicidade da interface

## Reportando Bugs

Ao reportar um bug, inclua:

- **Descrição**: O que acontece vs. o que deveria acontecer
- **Passos para reproduzir**: Sequência de ações
- **Comportamento esperado**: Resultado correto
- **Screenshots**: Se aplicável
- **Ambiente**: Navegador e versão
- **Dados de exemplo**: Se o bug depende de dados específicos

## Perguntas e Discussões

Para dúvidas sobre arquitetura ou decisões de design, abra uma issue com a tag `question` antes de começar a implementar.
