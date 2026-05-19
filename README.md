# Gerenciador de Tarefas com Testes Unitários

Este projeto é uma aplicação de gerenciamento de tarefas (To-Do List) desenvolvida com o objetivo de aplicar conceitos práticos de testes unitários em componentes, hooks customizados e páginas.

O projeto foi estruturado utilizando **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Jest** e **React Testing Library**, cumprindo rigorosamente os requisitos solicitados no exercício do módulo 26.

## 🚀 Funcionalidades Implementadas

- **Lista de Tarefas:** Exibição inicial de tarefas mockadas estruturadas de forma limpa.
- **Formulário de Adição (`<NovaTarefa />`):** Componente do tipo Client com formulário controlado e validação para impedir campos vazios.
- **Custom Hook (`useContadorDeTarefas`):** Hook reativo e isolado para calcular e expor o total de tarefas, tarefas concluídas e pendentes.
- **Interface Moderna:** UI responsiva inspirada em cards de controle de métricas construída com Tailwind CSS.

## 📁 Estrutura do Projeto

```text
app/
├── layout.tsx
└── page.tsx                # Server Component (Página Principal)
components/
└── NovaTarefa.tsx          # Client Component (Formulário)
hooks/
└── useContadorDeTarefas.ts  # Hook personalizado para contagem de tarefas
__tests__/
├── page.test.tsx           # Teste unitário da página principal
├── NovaTarefa.test.tsx     # Teste unitário do formulário e validações
└── useContadorDeTarefas.test.ts # Teste isolado do hook utilizando renderHook