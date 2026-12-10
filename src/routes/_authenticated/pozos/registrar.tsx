import { NuevoPozo } from '@/features/pozos/nuevo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/pozos/registrar')({
    component: NuevoPozo,
})
