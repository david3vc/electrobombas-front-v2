import { useState } from 'react'

export type WizardStepStatus = 'done' | 'active' | 'locked'

export interface WizardStepDefinition {
    id: string
    title: string
}

/**
 * Maneja el estado de un wizard de pasos lineales:
 * - `currentStep` — el paso que se muestra ahora.
 * - `goNext` / `goBack` — avanzan/retroceden un paso.
 * - `goToStep` — salta directo a un paso, pero SOLO si ya fue completado
 *   (evita que el usuario se salte pasos sin llenar, ver `statusOf`).
 * - `statusOf(id)` — 'done' | 'active' | 'locked', para pintar el
 *   `WizardNav` (ver wizard-nav.tsx).
 *
 * No valida el contenido de cada paso — eso es responsabilidad del
 * formulario de cada paso (ej. no llamar `goNext` si el form no es
 * válido). Este hook solo administra "en qué paso estoy".
 */
export function useWizard(steps: WizardStepDefinition[]) {
    const [currentIndex, setCurrentIndex] = useState(0)

    const currentStep = steps[currentIndex]
    const isFirstStep = currentIndex === 0
    const isLastStep = currentIndex === steps.length - 1

    const goNext = () => {
        setCurrentIndex((i) => Math.min(i + 1, steps.length - 1))
    }

    const goBack = () => {
        setCurrentIndex((i) => Math.max(i - 1, 0))
    }

    const goToStep = (id: string) => {
        const targetIndex = steps.findIndex((s) => s.id === id)
        if (targetIndex === -1) return
        // Solo permite saltar a pasos ya completados (o el actual).
        if (targetIndex <= currentIndex) setCurrentIndex(targetIndex)
    }

    const statusOf = (id: string): WizardStepStatus => {
        const index = steps.findIndex((s) => s.id === id)
        if (index < currentIndex) return 'done'
        if (index === currentIndex) return 'active'
        return 'locked'
    }

    return {
        currentStep,
        currentIndex,
        isFirstStep,
        isLastStep,
        goNext,
        goBack,
        goToStep,
        statusOf,
    }
}
