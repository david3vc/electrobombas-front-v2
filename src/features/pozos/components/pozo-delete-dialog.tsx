// features/pozos/components/pozo-delete-dialog.tsx
import { ConfirmDialog } from '@/components/confirm-dialog'
import { usePozoDeleteById } from '../data/pozo-hooks'
import type { PozoResponse } from '../data/schema'

type PozoDeleteDialogProps = {
    pozo: PozoResponse
    open: boolean
    onOpenChange: (open: boolean) => void
}

// El endpoint DELETE alterna el estado (true <-> false), así que este mismo
// modal sirve para eliminar (pozo activo) y para restaurar (pozo inactivo).
export function PozoDeleteDialog({
    pozo,
    open,
    onOpenChange,
}: PozoDeleteDialogProps) {
    const { mutate, isPending } = usePozoDeleteById()
    const isActive = pozo.estado

    const handleConfirm = () => {
        mutate(pozo.id, {
            onSuccess: () => onOpenChange(false),
        })
    }

    return (
        <ConfirmDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isActive ? `Eliminar pozo ${pozo.numero}` : 'Restaurar pozo'}
            desc={
                isActive ? (
                    <>
                        ¿Seguro que quieres eliminar el pozo{' '}
                        <strong>{pozo.numero}</strong>? Quedará como inactivo.
                        Podrás restaurarlo después.
                    </>
                ) : (
                    <>
                        ¿Quieres restaurar el pozo <strong>{pozo.numero}</strong>
                        ? Volverá a estar activo.
                    </>
                )
            }
            confirmText={isActive ? 'Eliminar' : 'Restaurar'}
            destructive={isActive}
            isLoading={isPending}
            handleConfirm={handleConfirm}
        />
    )
}