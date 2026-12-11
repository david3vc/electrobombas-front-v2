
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
    nextDisabled?: boolean
    nextLabel?: string
    children: React.ReactNode
    className?: string
}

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
    const currentIndex = steps.findIndex(
        (step) => statusOf(step.id) === 'active'
    )

    const progress = steps.length > 0
        ? ((currentIndex + 1) / steps.length) * 100
        : 0

    return (
        <div
            className={cn(
                'flex min-w-0 flex-col items-stretch gap-5 md:flex-row md:items-start md:gap-7',
                className
            )}
        >
            {/* Navegación lateral: escritorio */}
            <WizardNav
                steps={steps}
                statusOf={statusOf}
                onSelect={onSelectStep}
                className="hidden md:flex"
            />

            {/* Contenido principal */}
            <div className="min-w-0 flex-1 md:border-s md:ps-7">

                {/* Progreso: móvil */}
                <div className="mb-5 md:hidden">
                    <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium">
                            Paso {currentIndex + 1} de {steps.length}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {Math.round(progress)}% completado
                        </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Título del paso */}
                <div className="mb-4">
                    <h2 className="text-base font-semibold">
                        {stepTitle}
                    </h2>

                    {stepDescription && (
                        <p className="text-sm text-muted-foreground">
                            {stepDescription}
                        </p>
                    )}
                </div>

                {/* Formulario */}
                <div className="w-full max-w-2xl">
                    {children}
                </div>

                {/* Navegación inferior */}
                <div className="mt-6 flex w-full max-w-2xl items-center justify-between gap-3 border-t pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onBack}
                        disabled={isFirstStep || isLoading}
                        className="min-w-0 flex-1 sm:flex-none"
                    >
                        <ArrowLeft />
                        Anterior
                    </Button>

                    <Button
                        type="button"
                        onClick={onNext}
                        disabled={nextDisabled || isLoading}
                        className="min-w-0 flex-1 sm:flex-none"
                    >
                        {isLoading
                            ? 'Guardando...'
                            : isLastStep
                                ? (nextLabel ?? 'Guardar')
                                : 'Siguiente'
                        }

                        {!isLastStep && <ArrowRight />}
                    </Button>
                </div>
            </div>
        </div>
    )
}
