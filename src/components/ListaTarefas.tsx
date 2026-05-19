'use client'

import { Check, Trash2, Circle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Tarefa } from '@/src/types/tarefa'

interface ListaTarefasProps {
  tarefas: Tarefa[]
  onToggleTarefa: (id: string) => void
  onRemoverTarefa: (id: string) => void
}

export function ListaTarefas({ tarefas, onToggleTarefa, onRemoverTarefa }: ListaTarefasProps) {
  if (tarefas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
        <Circle className="mb-3 h-12 w-12 opacity-50" />
        <p className="text-lg font-medium">Nenhuma tarefa cadastrada</p>
        <p className="text-sm">Adicione uma nova tarefa acima</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2" role="list" aria-label="Lista de tarefas">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className={cn(
            'group flex items-center gap-3 rounded-lg border p-4 transition-all',
            tarefa.concluida
              ? 'border-muted bg-muted/50'
              : 'border-border bg-card hover:border-primary/50'
          )}
        >
          <button
            type="button"
            onClick={() => onToggleTarefa(tarefa.id)}
            className={cn(
              'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
              tarefa.concluida
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-muted-foreground/50 hover:border-primary'
            )}
            aria-label={tarefa.concluida ? 'Marcar como pendente' : 'Marcar como concluída'}
          >
            {tarefa.concluida && <Check className="h-4 w-4" />}
          </button>

          <span
            className={cn(
              'flex-1 text-base transition-all',
              tarefa.concluida && 'text-muted-foreground line-through'
            )}
          >
            {tarefa.titulo}
          </span>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemoverTarefa(tarefa.id)}
            className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive"
            aria-label={`Remover tarefa: ${tarefa.titulo}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </li>
      ))}
    </ul>
  )
}
