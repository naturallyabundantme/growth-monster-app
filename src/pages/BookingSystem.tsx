import { SEOHead } from "@/components/SEOHead";
import BookingSystemPage from "@/components/saas/BookingSystemPage";
import {
  BOOKING_SYSTEM_FAQS,
  BOOKING_SYSTEM_META,
} from "@/components/saas/bookingSystem";
import { articleSchema, faqSchema, webPageSchema } from "@/lib/seo";

const BookingSystem = () => (
  <>
    <SEOHead
      title={BOOKING_SYSTEM_META.title}
      description={BOOKING_SYSTEM_META.description}
      canonical={BOOKING_SYSTEM_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Online booking", path: BOOKING_SYSTEM_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: BOOKING_SYSTEM_META.title,
          description: BOOKING_SYSTEM_META.description,
          path: BOOKING_SYSTEM_META.path,
          speakable: ["h1", "#faq"],
        }),
        articleSchema({
          headline: "Online booking that fills the calendar",
          description: BOOKING_SYSTEM_META.description,
          path: BOOKING_SYSTEM_META.path,
          datePublished: BOOKING_SYSTEM_META.published,
        }),
        faqSchema(BOOKING_SYSTEM_FAQS),
      ]}
    />
    <BookingSystemPage />
  </>
);

export default BookingSystem;
