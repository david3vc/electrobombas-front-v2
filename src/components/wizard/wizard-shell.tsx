import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { type WizardStepStatus } from './use-wizard'
import { WizardNav } from './wizard-nav'

interface WizardShellProps {
    steps: { id: string; title: string; icon: React.ReactNode }[]
    statusOf: (id: string) => WizardStepStatus
    onSelectStep: (id: string) => void
    stepTitle: string
    stepDescription?: string
    isFirstStep: boolean
    isLastStep: boolean
    isLoading: boolean
    onBack: () => void
    onNext: () => void
    /** Deshabilita "Siguiente" (ej. mientras el form del paso no es válido). */
    nextDisabled?: boolean
    nextLabel?: string
    children: React.ReactNode
    className?: string
}

/**
 * Cascarón visual reutilizable para cualquier wizard de pasos con
 * navegación lateral (mismo patrón que `features/settings`, pero con
 * estados done/active/locked en vez de navegación libre — ver
 * use-wizard.ts).
 *
 * El contenido de cada paso (los campos del formulario) se pasa como
 * `children` — este componente NO sabe nada de qué está adentro de
 * cada paso, solo arma el layout y los botones Anterior/Siguiente.
 */
export function WizardShell({
    steps,
    statusOf,
    onSelectStep,
    stepTitle,
    stepDescription,
    isFirstStep,
    isLastStep,
    isLoading,
    onBack,
    onNext,
    nextDisabled,
    nextLabel,
    children,
    className,
}: WizardShellProps) {
    return (
        <div className={cn('flex items-start gap-7', className)}>
            <WizardNav
                steps={steps}
                statusOf={statusOf}
                onSelect={onSelectStep}
            />

            <div className='flex-1 border-s ps-7'>
                <div className='mb-4'>
                    <h2 className='text-base font-semibold'>{stepTitle}</h2>
                    {stepDescription && (
                        <p className='text-sm text-muted-foreground'>
                            {stepDescription}
                        </p>
                    )}
                </div>

                <div className='max-w-2xl'>{children}</div>

                <div className='mt-6 flex max-w-2xl justify-between border-t pt-4'>
                    <Button
                        type='button'
                        variant='outline'
                        onClick={onBack}
                        disabled={isFirstStep}
                    >
                        <ArrowLeft />
                        Anterior
                    </Button>
                    <Button
                        type='button'
                        onClick={onNext}
                        disabled={nextDisabled || isLoading}
                    >
                        {isLastStep ? (nextLabel ?? 'Guardar') : 'Siguiente'}
                        {!isLastStep && <ArrowRight />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
