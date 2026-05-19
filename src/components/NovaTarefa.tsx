'use client'

import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NovaTarefaProps {
  onAdicionarTarefa: (titulo: string) => void
}

export function NovaTarefa({ onAdicionarTarefa }: NovaTarefaProps) {
  const [titulo, setTitulo] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const tituloTrimmed = titulo.trim()

    if (!tituloTrimmed) {
      setErro('O título da tarefa não pode estar vazio')
      return
    }

    onAdicionarTarefa(tituloTrimmed)
    setTitulo('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="flex-1">
        <Input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={titulo}
          onChange={(e) => {
            setTitulo(e.target.value)
            if (erro) setErro('')
          }}
          aria-label="Nova tarefa"
          aria-invalid={!!erro}
          aria-describedby={erro ? 'erro-tarefa' : undefined}
          className="h-11"
        />
        {erro && (
          <p id="erro-tarefa" className="mt-1.5 text-sm text-destructive" role="alert">
            {erro}
          </p>
        )}
      </div>
      <Button type="submit" size="lg" className="h-11 px-4">
        <Plus className="mr-2 h-4 w-4" />
        Adicionar
      </Button>
    </form>
  )
}
