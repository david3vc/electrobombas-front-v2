import { createFileRoute } from '@tanstack/react-router'
import { Mantenimientos } from '@/features/mantenimientos'

export const Route = createFileRoute('/_authenticated/mantenimientos/')({
    component: Mantenimientos,
})
