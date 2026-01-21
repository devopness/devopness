import PrivatePageLayout from 'src/_layouts/PrivatePageLayout'

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <PrivatePageLayout>{children}</PrivatePageLayout>
}
