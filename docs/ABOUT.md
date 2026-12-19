# Sobre o Projeto — Visão Geral e Propósito (Linhagem SPARK)

## História e Motivação

O sistema **Manutenção** foi desenvolvido para resolver um problema real enfrentado por assistências técnicas de computadores: a falta de controle organizado sobre o fluxo de ordens de serviço. Muitas pequenas oficinas ainda utilizam papel, planilhas desorganizadas ou sistemas complexos demais para suas necessidades.

A motivação surgiu da necessidade de uma solução que:

- Seja simples de usar, sem curva de aprendizado steep
- Funcione offline, sem depender de servidores ou internet
- Rastreie cada equipamento desde a entrada até a entrega
- Forneça relatórios claros para gestão do negócio
- Proteja os dados dos clientes sem vulnerabilidades de nuvem

## Filosofia da Marca

Este projeto incorpora os valores da **SparkMauricio** em cada aspecto do design:

### Privacidade

- **Dados locais**: Todas as informações ficam armazenadas no dispositivo do usuário, nunca são enviadas para servidores externos
- **Sem rastreamento**: Zero telemetria, cookies ou coleta de dados
- **Segurança**: Sanitização rigorosa contra ataques XSS

### Eficiência

- **Interface direta**: Zero cliques desnecessários, fluxo otimizado
- **Arquitetura leve**: Sem frameworks pesados, carregamento instantâneo
- **Automação**: Numeração automática de OS, compressão de imagens, filtros inteligentes

### Autonomia

- **Local-First**: Funciona completamente offline
- **Independência**: Sem dependências de serviços externos
- **Portabilidade**: Arquivo único que roda em qualquer navegador

### Design

- **Clareza visual**: Cores de status intuitivas, layout organizado
- **Acessibilidade**: Suporte a tema escuro, tipografia legível
- **Responsividade**: Funciona em desktop, tablet e mobile

## Público-Alvo

### Usuários Primários

- **Assistências técnicas de computadores** que precisam organizar o fluxo de serviço
- **Técnicos** que realizam diagnósticos e necessitam documentar o trabalho
- **Atendentes** que registram a entrada e a saída de equipamentos

### Valor Gerado

- **Organização**: Elimina perda de informações e esquecimentos
- **Profissionalismo**: Comprovantes impressos com diagnóstico e assinaturas
- **Produtividade**: Filtros e buscas rápidas economizam tempo
- **Gestão**: Relatórios e dashboards para tomada de decisões
- **Confiança**: Clientes recebem documentação profissional

## Visão de Futuro

### Curto Prazo

- [ ] Backup e restauração de dados via arquivo JSON
- [ ] Histórico de alterações por ordem de serviço
- [ ] Campo para valor do serviço e forma de pagamento
- [ ] Notificações visuais para equipamentos parados há muito tempo

### Médio Prazo

- [ ] Modo multi-usuário com compartilhamento local
- [ ] Integração com impressora térmica para etiquetas
- [ ] Estatísticas e gráficos de produtividade
- [ ] Campo para peças utilizadas no reparo

### Longo Prazo

- [ ] Aplicativo mobile (PWA) para tablets
- [ ] Sincronização opcional via WebDAV/Nextcloud
- [ ] API para integração com sistemas de estoque
- [ ] Modelo de dados extensível para outros tipos de equipamentos
