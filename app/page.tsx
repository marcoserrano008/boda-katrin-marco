import { WeddingInvitation } from '@/components/wedding-invitation'
import { weddingData } from '@/lib/wedding-data'

type PageProps = {
  searchParams: Promise<{
    nombre?: string | string[]
    invitados?: string | string[]
  }>
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0]?.trim() : value?.trim()
}

export default async function Page({ searchParams }: PageProps) {
  const query = await searchParams
  const confirmationName = firstValue(query.nombre) ?? ''
  const recipientName =
    confirmationName || weddingData.defaults.recipientName
  const guestPasses =
    firstValue(query.invitados) || weddingData.defaults.guestPasses

  return (
    <WeddingInvitation
      recipientName={recipientName}
      confirmationName={confirmationName}
      guestPasses={guestPasses}
    />
  )
}

