'use client'

import { useMemo } from 'react'
import type { Tarefa } from '@/src/types/tarefa'

interface ContadorDeTarefas {
  total: number
  concluidas: number
  pendentes: number
}

export function useContadorDeTarefas(tarefas: Tarefa[]): ContadorDeTarefas {
  return useMemo(() => {
    const total = tarefas.length
    const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length
    const pendentes = total - concluidas

    return {
      total,
      concluidas,
      pendentes,
    }
  }, [tarefas])
}
