import type { Metadata } from "next";
import { getServerTranslation } from "@/services/i18n";
import { Trans } from "react-i18next/TransWithoutContext";
import Link from "next/link";

type Props = {
  params: Promise<{ language: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const { t } = await getServerTranslation(params.language, "home");

  return {
    title: t("title"),
  };
}

export default async function Home(props: Props) {
  const params = await props.params;
  const { t, i18n } = await getServerTranslation(params.language, "home");
  const lang = params.language;

  return (
    <div className="container mx-auto flex min-h-[90vh] max-w-3xl flex-col justify-between px-4 py-8">
      <div className="space-y-4">
        <h1
          className="text-3xl font-semibold tracking-tight"
          data-testid="home-title"
        >
          {t("title")}
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          <Trans
            i18nKey="description"
            t={t}
            i18n={i18n}
            components={{
              0: (
                <a
                  className="text-primary underline underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/brocoders/extensive-react-boilerplate/blob/main/docs/README.md"
                />
              ),
            }}
          />
        </p>
      </div>
      <div className="mx-auto pt-8">
        <Link
          href={`/${lang}/privacy-policy`}
          className="text-primary text-sm underline underline-offset-4"
        >
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
