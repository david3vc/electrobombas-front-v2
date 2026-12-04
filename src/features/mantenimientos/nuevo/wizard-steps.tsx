import { ClipboardList, Ruler, Search, Users, Wrench } from 'lucide-react'

export const mantenimientoWizardSteps = [
    { id: 'pozo', title: 'Pozo', icon: <Search /> },
    { id: 'datos', title: 'Datos', icon: <ClipboardList /> },
    // { id: 'mediciones', title: 'Mediciones', icon: <Ruler /> },
    { id: 'equipo', title: 'Cambio de equipo', icon: <Wrench /> },
    { id: 'personal', title: 'Personal', icon: <Users /> },
] as const

export type MantenimientoWizardStepId =
    (typeof mantenimientoWizardSteps)[number]['id']
