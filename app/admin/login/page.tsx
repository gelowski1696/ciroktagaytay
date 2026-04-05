import Image from "next/image";
import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminConfig } from "@/lib/admin-session";
import { buildMetadata } from "@/lib/site";

type AdminLoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

function getPageMessage(error: string | undefined, isConfigured: boolean) {
  if (!isConfigured || error === "config") {
    return {
      title: "Admin setup required",
      body: "Add ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET to .env.local before signing in.",
    };
  }

  return {
    title: "Secure admin access",
    body: "Use the internal admin credentials to review booking requests and keep records updated.",
  };
}

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Admin Login | Cirok Tagaytay",
    description:
      "Protected admin access for booking management at Cirok Tagaytay.",
    path: "/admin/login",
    noIndex: true,
  });
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const { error } = await searchParams;
  const { isConfigured } = getAdminConfig();
  const message = getPageMessage(error, isConfigured);

  return (
    <div className="min-h-screen bg-cream px-4 py-8 md:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-sm border border-stone-light bg-white shadow-[0_30px_80px_rgba(44,44,42,0.12)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="relative min-h-[18rem] overflow-hidden">
          <Image
            src="/building_view.jpg"
            alt="Exterior view of Cirok Tagaytay."
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 54vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(44,44,42,0.12)_0%,rgba(44,44,42,0.72)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 grid gap-4 px-6 py-8 text-cream md:px-8 md:py-10">
            <p className="eyebrow text-moss-pale">Cirok Tagaytay Admin</p>
            <h1 className="max-w-md font-display text-5xl font-light leading-none md:text-6xl">
              Manage booking records from one secure workspace.
            </h1>
            <p className="max-w-lg text-sm leading-7 text-cream/90 md:text-base">
              Review pending requests, keep booking records organized, and prepare
              the team for confirmation workflows in the next phase.
            </p>
          </div>
        </div>

        <div className="flex items-center px-6 py-10 md:px-8 lg:px-10">
          <div className="mx-auto w-full max-w-md space-y-8">
            <div className="space-y-4">
              <p className="eyebrow text-moss">Protected Access</p>
              <h2 className="font-display text-4xl font-light text-text md:text-5xl">
                {message.title}
              </h2>
              <p className="text-sm leading-7 text-text-muted md:text-base">
                {message.body}
              </p>
            </div>

            {!isConfigured ? (
              <div className="rounded-sm border border-earth/20 bg-earth/5 px-5 py-5 text-sm leading-7 text-earth">
                The admin workspace is ready, but access is disabled until the admin
                environment variables are added locally.
              </div>
            ) : null}

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
