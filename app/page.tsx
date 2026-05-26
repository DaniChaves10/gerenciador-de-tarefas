import { GerenciadorTarefas } from '@/src/components/GerenciadorTarefas'
import type { Tarefa } from '@/src/types/tarefa'

const tarefasIniciais: Tarefa[] = [
  { id: '1', titulo: 'Estudar React Testing Library', concluida: true },
  { id: '2', titulo: 'Implementar testes unitários', concluida: false },
  { id: '3', titulo: 'Revisar documentação do Jest', concluida: false },
  { id: '4', titulo: 'Criar componentes acessíveis', concluida: true },
]

export default async function Page() {
  const dadosIniciais = await Promise.resolve(tarefasIniciais)

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      {}
      <GerenciadorTarefas tarefasIniciais={dadosIniciais} />
    </main>
  )
}