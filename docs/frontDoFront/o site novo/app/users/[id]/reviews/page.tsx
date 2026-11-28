import { PublicReviews } from '@/components/lia-worker-pages'

type PageProps = { params: Promise<{ id: string }> }

export default async function Page({ params }: PageProps) {
  await params
  return <PublicReviews />
}
