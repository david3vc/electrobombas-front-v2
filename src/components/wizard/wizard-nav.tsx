import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type WizardStepDefinition, type WizardStepStatus } from './use-wizard'

interface WizardNavProps {
    steps: (WizardStepDefinition & { icon: React.ReactNode })[]
    statusOf: (id: string) => WizardStepStatus
    onSelect: (id: string) => void
    className?: string
}

export function WizardNav({
    steps,
    statusOf,
    onSelect,
    className,
}: WizardNavProps) {
    return (
        <div className={cn('flex w-45 shrink-0 flex-col gap-0.5', className)}>
            {steps.map((step) => {
                const status = statusOf(step.id)
                return (
                    <button
                        key={step.id}
                        type='button'
                        disabled={status === 'locked'}
                        onClick={() => onSelect(step.id)}
                        className={cn(
                            'flex items-center gap-2 rounded-md px-2.5 py-1.5 text-start text-sm',
                            status === 'active' &&
                                'bg-accent font-medium text-accent-foreground',
                            status === 'done' &&
                                'cursor-pointer text-foreground hover:bg-accent/50',
                            status === 'locked' &&
                                'cursor-default text-muted-foreground/50'
                        )}
                    >
                        {status === 'done' ? (
                            <Check className='size-3.5 text-green-600 dark:text-green-500' />
                        ) : (
                            <span className='[&_svg]:size-3.5'>
                                {step.icon}
                            </span>
                        )}
                        {step.title}
                    </button>
                )
            })}
        </div>
    )
}
