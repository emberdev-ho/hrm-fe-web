import type { Metadata } from "next";
import { getServerTranslation } from "@/services/i18n";
type Props = {
  params: Promise<{ language: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const { t } = await getServerTranslation(params.language, "privacy-policy");

  return {
    title: t("title"),
  };
}

async function PrivacyPolicy(props: Props) {
  const params = await props.params;
  const { t } = await getServerTranslation(params.language, "privacy-policy");

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1
        className="mb-4 text-3xl font-bold tracking-tight"
        data-testid="privacy-policy-title"
      >
        {t("title")}
      </h1>
      <p className="mb-4 leading-relaxed">{t("lastUpdated")}</p>
      <p
        className="mb-4 leading-relaxed"
        data-testid="privacy-policy-description"
      >
        {t("description1")}
      </p>
      <p className="mb-4 leading-relaxed">{t("description2")}</p>
      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("interpretation_and_definitions")}
      </h2>
      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("interpretation")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("interpretation_description")}</p>
      <h3 className="mt-10 mb-4 text-xl font-semibold">{t("definitions")}</h3>
      <p className="mb-4 leading-relaxed">{t("definitions_description")}</p>
      <ul className="mb-6 list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          <strong>{t("account_title")}</strong>
          {t("account_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("affiliate_title")}</strong>
          {t("affiliate_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("company_title")}</strong>
          {t("company_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("cookies_title")}</strong>
          {t("cookies_definition")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("device_title")}</strong>
          {t("device_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("personal_data_title")}</strong>
          {t("personal_data_definition")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("service_title")}</strong>
          {t("service_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("service_provider_title")}</strong>
          {t("service_provider_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("usage_data_title")}</strong>
          {t("usage_data_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("website_title")}</strong>
          {t("website_description")}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="https://react-boilerplate-coral.vercel.app/"
          >
            https://react-boilerplate-coral.vercel.app
          </a>
        </li>
        <li className="leading-relaxed">
          <strong>{t("you_title")}</strong>
          {t("you_description")}
        </li>
      </ul>
      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("collecting_and_using_personal_data")}
      </h2>
      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("types_of_data_collected")}
      </h3>
      <h4 className="mt-6 mb-2 text-lg font-semibold">{t("personal_data")}</h4>
      <p className="mb-4 leading-relaxed">{t("personal_data_description")}</p>
      <ul className="mb-3 list-disc space-y-2 pl-8">
        <li className="leading-relaxed">{t("usage_data")}</li>
      </ul>
      <h4 className="mt-6 mb-2 text-lg font-semibold">{t("usage_data")}</h4>
      <p className="mb-4 leading-relaxed">{t("usage_data_auto_collected")}</p>
      <p className="mb-4 leading-relaxed">
        {t("mobile_device_info_collection")}
      </p>
      <p className="mb-4 leading-relaxed">{t("browser_info_collection")}</p>
      <h4 className="mt-6 mb-2 text-lg font-semibold">
        {t("tracking_technologies_and_cookies")}
      </h4>
      <p className="mb-4 leading-relaxed">
        {t("tracking_technologies_and_cookies_description")}
      </p>
      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          <strong>{t("cookies_or_browser_cookies")}</strong>{" "}
          {t("cookies_description")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("web_beacons")}</strong> {t("web_beacons_description")}
        </li>
      </ul>
      <p className="mb-4 leading-relaxed">{t("cookies_paragraph")}</p>
      <p className="mb-4 leading-relaxed">{t("purpose_of_cookies")}</p>
      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          <p className="mb-4 font-bold">{t("necessary_cookies_title")}</p>
          <p className="mb-4 leading-relaxed">{t("session_cookies")}</p>
          <p className="mb-4 leading-relaxed">{t("administered_by")}</p>
          <p className="mb-4 leading-relaxed">
            {t("necessary_cookies_purpose")}
          </p>
        </li>
        <li className="leading-relaxed">
          <p className="mb-4 font-bold">{t("cookies_policy_title")}</p>
          <p className="mb-4 leading-relaxed">{t("persistent_cookies")}</p>
          <p className="mb-4 leading-relaxed">{t("administered_by")}</p>
          <p className="mb-4 leading-relaxed">{t("cookies_policy_purpose")}</p>
        </li>
        <li className="leading-relaxed">
          <p className="mb-4 font-bold">{t("functionality_cookies_title")}</p>
          <p className="mb-4 leading-relaxed">{t("persistent_cookies")}</p>
          <p className="mb-4 leading-relaxed">{t("administered_by")}</p>
          <p className="mb-4 leading-relaxed">
            {t("functionality_cookies_purpose")}
          </p>
        </li>
      </ul>
      <p className="mb-4 leading-relaxed">{t("cookies_policy_info")}</p>
      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("use_of_personal_data")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("personal_data_purposes")}</p>
      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          <strong>{t("provide_and_maintain_service")}</strong>{" "}
          {t("provide_and_maintain_service_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("manage_account")}</strong> {t("manage_account_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("performance_of_contract")}</strong>{" "}
          {t("performance_of_contract_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("contact_you")}</strong> {t("contact_you_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("provide_news_and_offers")}</strong>{" "}
          {t("provide_news_and_offers_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("manage_requests")}</strong> {t("manage_requests_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("business_transfers")}</strong>{" "}
          {t("business_transfers_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("other_purposes")}</strong> {t("other_purposes_desc")}
        </li>
      </ul>
      <p className="mb-4 leading-relaxed">{t("personal_data_sharing")}</p>
      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          <strong>{t("with_service_providers")}</strong>{" "}
          {t("with_service_providers_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("for_business_transfers")}</strong>{" "}
          {t("for_business_transfers_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("with_affiliates")}</strong> {t("with_affiliates_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("with_business_partners")}</strong>{" "}
          {t("with_business_partners_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("with_other_users")}</strong> {t("with_other_users_desc")}
        </li>
        <li className="leading-relaxed">
          <strong>{t("with_consent")}</strong> {t("with_consent_desc")}
        </li>
      </ul>
      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("retention_of_personal_data")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("retention_policy_paragraph1")}</p>
      <p className="mb-4 leading-relaxed">{t("retention_policy_paragraph2")}</p>

      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("transfer_of_personal_data")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("transfer_info_paragraph1")}</p>
      <p className="mb-4 leading-relaxed">{t("transfer_info_paragraph2")}</p>
      <p className="mb-4 leading-relaxed">{t("transfer_info_paragraph3")}</p>

      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("delete_personal_data")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("delete_info_paragraph1")}</p>
      <p className="mb-4 leading-relaxed">{t("delete_info_paragraph2")}</p>
      <p className="mb-4 leading-relaxed">{t("delete_info_paragraph3")}</p>
      <p className="mb-4 leading-relaxed">{t("delete_info_paragraph4")}</p>

      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("disclosure_of_personal_data")}
      </h3>
      <h4 className="mt-6 mb-2 text-lg font-semibold">
        {t("business_transactions")}
      </h4>
      <p className="mb-4 leading-relaxed">
        {t("business_transactions_paragraph")}
      </p>

      <h4 className="mt-6 mb-2 text-lg font-semibold">
        {t("law_enforcement")}
      </h4>
      <p className="mb-4 leading-relaxed">{t("law_enforcement_paragraph")}</p>

      <h4 className="mt-6 mb-2 text-lg font-semibold">
        {t("other_legal_requirements")}
      </h4>
      <p className="mb-4 leading-relaxed">
        {t("other_legal_requirements_paragraph")}
      </p>
      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">{t("legal_requirement_item1")}</li>
        <li className="leading-relaxed">{t("legal_requirement_item2")}</li>
        <li className="leading-relaxed">{t("legal_requirement_item3")}</li>
        <li className="leading-relaxed">{t("legal_requirement_item4")}</li>
        <li className="leading-relaxed">{t("legal_requirement_item5")}</li>
      </ul>

      <h3 className="mt-10 mb-4 text-xl font-semibold">
        {t("security_of_personal_data")}
      </h3>
      <p className="mb-4 leading-relaxed">{t("security_paragraph")}</p>

      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("childrens_privacy")}
      </h2>
      <p className="mb-4 leading-relaxed">
        {t("childrens_privacy_paragraph1")}
      </p>
      <p className="mb-4 leading-relaxed">
        {t("childrens_privacy_paragraph2")}
      </p>

      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("links_to_other_websites")}
      </h2>
      <p className="mb-4 leading-relaxed">
        {t("links_to_other_websites_paragraph1")}
      </p>
      <p className="mb-4 leading-relaxed">
        {t("links_to_other_websites_paragraph2")}
      </p>

      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("changes_to_privacy_policy")}
      </h2>
      <p className="mb-4 leading-relaxed">
        {t("changes_to_privacy_policy_paragraph1")}
      </p>
      <p className="mb-4 leading-relaxed">
        {t("changes_to_privacy_policy_paragraph2")}
      </p>
      <p className="mb-4 leading-relaxed">
        {t("changes_to_privacy_policy_paragraph3")}
      </p>

      <h2 className="mt-14 mb-4 text-2xl font-semibold tracking-tight">
        {t("contact_us")}
      </h2>
      <p className="mb-4 leading-relaxed">{t("contact_us_paragraph")}</p>

      <ul className="list-disc space-y-2 pl-8">
        <li className="leading-relaxed">
          {t("contact_us_by_email")}{" "}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="mailto:boilerplates@brocoders.com"
          >
            boilerplates@brocoders.com
          </a>
        </li>
        <li className="leading-relaxed">
          {t("contact_us_on_website")}{" "}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="https://bcboilerplates.com/"
          >
            bc boilerplates
          </a>
        </li>
        <li className="leading-relaxed">
          {t("contact_us_on_github_discussions")}{" "}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="https://github.com/brocoders/nestjs-boilerplate/discussions"
          >
            nestjs-boilerplate
          </a>{" "}
          {t("contact_us_on_github_discussions_or")}{" "}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="https://github.com/brocoders/extensive-react-boilerplate/discussions"
          >
            extensive-react-boilerplate
          </a>
        </li>
        <li className="leading-relaxed">
          {t("contact_us_on_discord")}{" "}
          <a
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="external noopener noreferrer"
            href="https://discord.com/channels/520622812742811698/1197293125434093701"
          >
            channel
          </a>
        </li>
      </ul>
    </div>
  );
}
export default PrivacyPolicy;
