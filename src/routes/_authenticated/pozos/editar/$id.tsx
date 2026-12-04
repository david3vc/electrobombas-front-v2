import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/pozos/editar/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/pozos/editar/$id"!</div>
}
