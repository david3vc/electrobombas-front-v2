import { NuevoPozo } from '@/features/pozos/nuevo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/pozos/registrar')({
    component: NuevoPozo,
})

function RouteComponent() {
    // TODO: reemplazar por el formulario (features/pozos/pozo-create.tsx),
    // adaptado de PozoCreate.tsx del proyecto viejo.
    return <div>Formulario de registro de pozo — próximamente</div>
}
