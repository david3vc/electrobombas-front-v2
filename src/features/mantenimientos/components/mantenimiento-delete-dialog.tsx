// features/pozos/components/pozo-delete-dialog.tsx
import { ConfirmDialog } from '@/components/confirm-dialog'
import { MantenimientoResponse } from '../data/schema'
import { useMantenimientoDeleteById } from '../data/mantenimiento-hooks'

type PozoDeleteDialogProps = {
    mantenimiento: MantenimientoResponse
    open: boolean
    onOpenChange: (open: boolean) => void
}


export function MantenimientoDeleteDialog({
    mantenimiento,
    open,
    onOpenChange,
}: PozoDeleteDialogProps) {
    const { mutate, isPending } = useMantenimientoDeleteById()
    const isActive = mantenimiento.estado

    const handleConfirm = () => {
        mutate(mantenimiento.id, {
            onSuccess: () => onOpenChange(false),
        })
    }

    return (
        <ConfirmDialog
            open={open}
            onOpenChange={onOpenChange}
            title={isActive ? `Eliminar mantenimiento del pozo ${mantenimiento.pozo?.numero}` : 'Restaurar mantenimiento'}
            desc={
                isActive ? (
                    <>
                        ¿Seguro que quieres eliminar el mantenimiento del pozo{' '}
                        <strong>{mantenimiento.pozo?.numero}</strong>? Quedará como inactivo.
                        Podrás restaurarlo después.
                    </>
                ) : (
                    <>
                        ¿Quieres restaurar el mantenimiento del pozo <strong>{mantenimiento.pozo?.numero}</strong>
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