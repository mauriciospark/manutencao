# Changelog

Este documento registra todas as alterações notáveis do projeto Manutenção.

## [1.0.0] - 2026-12-19

### Added

- Sistema completo de gestão de ordens de serviço para assistência técnica
- Módulo de Recepção com registro de entrada de equipamentos
- Upload de fotos do estado físico com compressão automática (max 800px, 70% JPEG)
- Geração automática de número sequencial de OS
- Filtros por status e busca textual em múltiplos campos
- Alerta visual de equipamentos prontos para entrega
- Confirmação de entrega ao cliente com registro de data
- Opção de desfazer entrega (retorna para "Já pode entregar")
- Módulo de Laboratório com gestão de diagnósticos técnicos
- Atribuição de técnico responsável
- Controle de status do equipamento (4 estágios)
- Emissão de comprovante de entrega com layout para assinaturas
- Exclusão de ordens de serviço com confirmação
- Módulo de Relatório com dashboard de resumo por status
- Tabela completa de todas as ordens de serviço
- Impressão de relatório completo via browser
- Exportação para CSV com BOM UTF-8 para compatibilidade Excel
- Tema claro/escuro automático baseado em preferência do sistema
- Interface responsiva para desktop, tablet e mobile
- Arquitetura Local-First com persistência via LocalStorage
- Sanitização XSS em toda renderização de dados do usuário
- Proteção contra perda de dados com rollback automático
- Cabeçalho oficial de copyright SparkMauricio em todos os arquivos
- Favicon personalizado
- Logo no cabeçalho da aplicação

### Changed

- Título da aplicação para "Manutenção"
- Favicon alterado para formato .ico

### Fixed

- N/A (versão inicial)

---

## Formato do Changelog

Este projeto segue o formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

**Tipos de alterações:**

- `Added` - Novas funcionalidades
- `Changed` - Modificações em funcionalidades existentes
- `Deprecated` - Funcionalidades que serão removidas
- `Removed` - Funcionalidades removidas
- `Fixed` - Correções de bugs
- `Security` - Correções de segurança
