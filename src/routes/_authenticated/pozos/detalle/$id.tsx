import { DetallePozo } from '@/features/pozos/detalle'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/pozos/detalle/$id')({
  component: DetallePozo,
})
