import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { NovaTarefa } from '@/src/components/NovaTarefa'

describe('NovaTarefa', () => {
  const mockOnAdicionarTarefa = jest.fn()

  beforeEach(() => {
    mockOnAdicionarTarefa.mockClear()
  })

  it('deve renderizar o input e o botão corretamente', () => {
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    expect(screen.getByLabelText('Nova tarefa')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument()
  })

  it('deve atualizar o valor do input ao digitar', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    await user.type(input, 'Nova tarefa de teste')

    expect(input).toHaveValue('Nova tarefa de teste')
  })

  it('deve chamar onAdicionarTarefa com o valor correto ao submeter', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa importante')
    await user.click(button)

    expect(mockOnAdicionarTarefa).toHaveBeenCalledTimes(1)
    expect(mockOnAdicionarTarefa).toHaveBeenCalledWith('Tarefa importante')
  })

  it('deve limpar o input após submeter com sucesso', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa importante')
    await user.click(button)

    expect(input).toHaveValue('')
  })

  it('não deve chamar onAdicionarTarefa se o campo estiver vazio', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const button = screen.getByRole('button', { name: /adicionar/i })
    await user.click(button)

    expect(mockOnAdicionarTarefa).not.toHaveBeenCalled()
  })

  it('deve exibir mensagem de erro se tentar submeter campo vazio', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const button = screen.getByRole('button', { name: /adicionar/i })
    await user.click(button)

    expect(screen.getByRole('alert')).toHaveTextContent('O título da tarefa não pode estar vazio')
  })

  it('não deve chamar onAdicionarTarefa se o campo contiver apenas espaços', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, '   ')
    await user.click(button)

    expect(mockOnAdicionarTarefa).not.toHaveBeenCalled()
  })

  it('deve limpar a mensagem de erro ao digitar no input', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.click(button)
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.type(input, 'Nova tarefa')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('deve submeter ao pressionar Enter', async () => {
    const user = userEvent.setup()
    render(<NovaTarefa onAdicionarTarefa={mockOnAdicionarTarefa} />)

    const input = screen.getByLabelText('Nova tarefa')
    await user.type(input, 'Tarefa via Enter{Enter}')

    expect(mockOnAdicionarTarefa).toHaveBeenCalledWith('Tarefa via Enter')
  })
})
