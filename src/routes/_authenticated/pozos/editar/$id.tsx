import { EditarPozo } from '@/features/pozos/editar'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/pozos/editar/$id')({
  component: EditarPozo,
})