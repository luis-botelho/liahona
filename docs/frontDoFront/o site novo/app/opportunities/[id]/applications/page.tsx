import { InterestedCandidates } from '@/components/lia-employer-pages'

type PageProps = { params: Promise<{ id: string }> }

export default async function Page({ params }: PageProps) {
  const { id } = await params
  return <InterestedCandidates opportunityId={id} />
}
