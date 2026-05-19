'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { NovaTarefa } from './NovaTarefa'
import { ListaTarefas } from './ListaTarefas'
import { ResumoTarefas } from './ResumoTarefas'
import { useContadorDeTarefas } from '@/src/hooks/useContadorDeTarefas'
import type { Tarefa } from '@/src/types/tarefa'

const tarefasIniciais: Tarefa[] = [
  { id: '1', titulo: 'Estudar React Testing Library', concluida: true },
  { id: '2', titulo: 'Implementar testes unitários', concluida: false },
  { id: '3', titulo: 'Revisar documentação do Jest', concluida: false },
  { id: '4', titulo: 'Criar componentes acessíveis', concluida: true },
]

export function GerenciadorTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais)
  const { total, concluidas, pendentes } = useContadorDeTarefas(tarefas)

  function adicionarTarefa(titulo: string) {
    const novaTarefa: Tarefa = {
      id: crypto.randomUUID(),
      titulo,
      concluida: false,
    }
    setTarefas((prev) => [novaTarefa, ...prev])
  }

  function toggleTarefa(id: string) {
    setTarefas((prev) =>
      prev.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
      )
    )
  }

  function removerTarefa(id: string) {
    setTarefas((prev) => prev.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <Card className="w-full max-w-2xl shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="text-center text-2xl font-bold">
          Gerenciador de Tarefas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ResumoTarefas total={total} concluidas={concluidas} pendentes={pendentes} />

        <Separator />

        <NovaTarefa onAdicionarTarefa={adicionarTarefa} />

        <div className="max-h-[400px] overflow-y-auto pr-1">
          <ListaTarefas
            tarefas={tarefas}
            onToggleTarefa={toggleTarefa}
            onRemoverTarefa={removerTarefa}
          />
        </div>
      </CardContent>
    </Card>
  )
}
