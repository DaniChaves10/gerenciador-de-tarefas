import { render, screen } from '@testing-library/react'
import Page from '../../app/page' 

describe('Page (Página Principal)', () => {
  it('deve renderizar o título do gerenciador de tarefas', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByText('Gerenciador de Tarefas')).toBeInTheDocument()
  })

  it('deve renderizar os cartões de resumo', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByText('Total')).toBeInTheDocument()
    expect(screen.getByText('Concluídas')).toBeInTheDocument()
    expect(screen.getByText('Pendentes')).toBeInTheDocument()
  })

  it('deve renderizar o formulário de nova tarefa', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByLabelText('Nova tarefa')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument()
  })

  it('deve renderizar a lista de tarefas mockadas', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByText('Estudar React Testing Library')).toBeInTheDocument()
    expect(screen.getByText('Implementar testes unitários')).toBeInTheDocument()
    expect(screen.getByText('Revisar documentação do Jest')).toBeInTheDocument()
    expect(screen.getByText('Criar componentes acessíveis')).toBeInTheDocument()
  })

  it('deve renderizar a lista de tarefas com o role list', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    expect(screen.getByRole('list', { name: 'Lista de tarefas' })).toBeInTheDocument()
  })

  it('deve exibir os valores corretos no resumo inicial', async () => {
    const PageComponent = await Page()
    render(PageComponent)

    const totalCard = screen.getByText('Total').closest('div')
    const concluidasCard = screen.getByText('Concluídas').closest('div')
    const pendentesCard = screen.getByText('Pendentes').closest('div')
    
  })
})