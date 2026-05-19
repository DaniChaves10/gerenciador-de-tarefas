import { renderHook } from '@testing-library/react'
import { useContadorDeTarefas } from '@/src/hooks/useContadorDeTarefas'
import type { Tarefa } from '@/src/types/tarefa'

describe('useContadorDeTarefas', () => {
  it('deve retornar zeros para lista vazia', () => {
    const { result } = renderHook(() => useContadorDeTarefas([]))

    expect(result.current.total).toBe(0)
    expect(result.current.concluidas).toBe(0)
    expect(result.current.pendentes).toBe(0)
  })

  it('deve contar corretamente uma lista com tarefas pendentes', () => {
    const tarefas: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: false },
      { id: '2', titulo: 'Tarefa 2', concluida: false },
      { id: '3', titulo: 'Tarefa 3', concluida: false },
    ]

    const { result } = renderHook(() => useContadorDeTarefas(tarefas))

    expect(result.current.total).toBe(3)
    expect(result.current.concluidas).toBe(0)
    expect(result.current.pendentes).toBe(3)
  })

  it('deve contar corretamente uma lista com tarefas concluídas', () => {
    const tarefas: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: true },
      { id: '2', titulo: 'Tarefa 2', concluida: true },
    ]

    const { result } = renderHook(() => useContadorDeTarefas(tarefas))

    expect(result.current.total).toBe(2)
    expect(result.current.concluidas).toBe(2)
    expect(result.current.pendentes).toBe(0)
  })

  it('deve contar corretamente uma lista mista', () => {
    const tarefas: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: true },
      { id: '2', titulo: 'Tarefa 2', concluida: false },
      { id: '3', titulo: 'Tarefa 3', concluida: true },
      { id: '4', titulo: 'Tarefa 4', concluida: false },
      { id: '5', titulo: 'Tarefa 5', concluida: true },
    ]

    const { result } = renderHook(() => useContadorDeTarefas(tarefas))

    expect(result.current.total).toBe(5)
    expect(result.current.concluidas).toBe(3)
    expect(result.current.pendentes).toBe(2)
  })

  it('deve atualizar o contador quando a lista mudar', () => {
    const tarefasIniciais: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: false },
    ]

    const { result, rerender } = renderHook(
      ({ tarefas }) => useContadorDeTarefas(tarefas),
      { initialProps: { tarefas: tarefasIniciais } }
    )

    expect(result.current.total).toBe(1)
    expect(result.current.pendentes).toBe(1)

    const tarefasAtualizadas: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: true },
      { id: '2', titulo: 'Tarefa 2', concluida: false },
    ]

    rerender({ tarefas: tarefasAtualizadas })

    expect(result.current.total).toBe(2)
    expect(result.current.concluidas).toBe(1)
    expect(result.current.pendentes).toBe(1)
  })

  it('deve manter a mesma referência se a lista não mudar', () => {
    const tarefas: Tarefa[] = [
      { id: '1', titulo: 'Tarefa 1', concluida: false },
    ]

    const { result, rerender } = renderHook(
      ({ tarefas }) => useContadorDeTarefas(tarefas),
      { initialProps: { tarefas } }
    )

    const primeiroResultado = result.current

    rerender({ tarefas })

    expect(result.current).toBe(primeiroResultado)
  })
})
