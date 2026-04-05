import { redirect } from "next/navigation";

type RoomsRedirectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function RoomsRedirectDetailPage({
  params,
}: RoomsRedirectDetailPageProps) {
  const { slug } = await params;
  redirect(`/packages/${slug}`);
}
