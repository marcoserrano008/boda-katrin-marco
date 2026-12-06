import { WeddingInvitation } from '@/components/wedding-invitation'
import { type GuestGender, weddingData } from '@/lib/wedding-data'

type PageProps = {
  searchParams: Promise<{
    nombre?: string | string[]
    invitados?: string | string[]
    g?: string | string[]
  }>
}

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0]?.trim() : value?.trim()
}

function parseGender(value: string | string[] | undefined): GuestGender | null {
  const normalized = firstValue(value)?.toUpperCase()
  if (normalized === 'F' || normalized === 'M') {
    return normalized
  }
  return null
}

export default async function Page({ searchParams }: PageProps) {
  const query = await searchParams
  const guestGender = parseGender(query.g)
  const confirmationName = firstValue(query.nombre) ?? ''
  const recipientName =
    confirmationName ||
    (guestGender
      ? weddingData.defaults.recipientNameByGender[guestGender]
      : weddingData.defaults.recipientName)
  const guestPasses =
    firstValue(query.invitados) || weddingData.defaults.guestPasses

  return (
    <WeddingInvitation
      recipientName={recipientName}
      confirmationName={confirmationName}
      guestPasses={guestPasses}
      guestGender={guestGender}
    />
  )
}

