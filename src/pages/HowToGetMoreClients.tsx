import { SEOHead } from "@/components/SEOHead";
import HowToGetMoreClientsPage from "@/components/saas/HowToGetMoreClientsPage";
import {
  MORE_CLIENTS_FAQS,
  MORE_CLIENTS_META,
} from "@/components/saas/howToGetMoreClients";
import { articleSchema, faqSchema, webPageSchema } from "@/lib/seo";

const HowToGetMoreClients = () => (
  <>
    <SEOHead
      title={MORE_CLIENTS_META.title}
      description={MORE_CLIENTS_META.description}
      canonical={MORE_CLIENTS_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "How to get more clients", path: MORE_CLIENTS_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: MORE_CLIENTS_META.title,
          description: MORE_CLIENTS_META.description,
          path: MORE_CLIENTS_META.path,
          speakable: ["h1", "#faq"],
        }),
        articleSchema({
          headline: "How to get more clients (without relying on referrals)",
          description: MORE_CLIENTS_META.description,
          path: MORE_CLIENTS_META.path,
          datePublished: MORE_CLIENTS_META.published,
        }),
        faqSchema(MORE_CLIENTS_FAQS),
      ]}
    />
    <HowToGetMoreClientsPage />
  </>
);

export default HowToGetMoreClients;
