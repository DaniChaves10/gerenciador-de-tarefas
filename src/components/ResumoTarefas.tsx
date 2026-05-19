'use client'

import { ListTodo, CheckCircle2, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface ResumoTarefasProps {
  total: number
  concluidas: number
  pendentes: number
}

export function ResumoTarefas({ total, concluidas, pendentes }: ResumoTarefasProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-primary/10 p-2">
            <ListTodo className="h-5 w-5 text-primary" />
          </div>
          <span className="text-2xl font-bold text-foreground">{total}</span>
          <span className="text-xs text-muted-foreground">Total</span>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10">
        <CardContent className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-emerald-500/10 p-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <span className="text-2xl font-bold text-foreground">{concluidas}</span>
          <span className="text-xs text-muted-foreground">Concluídas</span>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-gradient-to-br from-amber-500/5 to-amber-500/10">
        <CardContent className="flex flex-col items-center justify-center p-4">
          <div className="mb-2 rounded-full bg-amber-500/10 p-2">
            <Clock className="h-5 w-5 text-amber-500" />
          </div>
          <span className="text-2xl font-bold text-foreground">{pendentes}</span>
          <span className="text-xs text-muted-foreground">Pendentes</span>
        </CardContent>
      </Card>
    </div>
  )
}
