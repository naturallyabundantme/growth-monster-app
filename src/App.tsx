import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AppPlans from "./pages/AppPlans";
import IntroPricing from "./pages/IntroPricing";
import IntroPricingOptin from "./pages/IntroPricingOptin";
import Diagnostic from "./pages/Diagnostic";
import Survey from "./pages/Survey";
import Industry from "./pages/Industry";
import ManagedCrm from "./pages/ManagedCrm";
import InHouseBuild from "./pages/InHouseBuild";
import Cro from "./pages/Cro";
import Compare from "./pages/Compare";
import CompareCrm from "./pages/CompareCrm";
import SpeedToLead from "./pages/SpeedToLead";
import CrmForServiceBusinesses from "./pages/CrmForServiceBusinesses";
import CrmPricingAustralia from "./pages/CrmPricingAustralia";
import HowToGetMoreClients from "./pages/HowToGetMoreClients";
import ConsistentLeads from "./pages/ConsistentLeads";
import LeadGeneration from "./pages/LeadGeneration";
import QuoteFollowUp from "./pages/QuoteFollowUp";
import GoogleReviewsAutomation from "./pages/GoogleReviewsAutomation";
import BookingSystem from "./pages/BookingSystem";
import BusinessGrowthConsultant from "./pages/BusinessGrowthConsultant";
import ConsistentLeadFlow from "./pages/ConsistentLeadFlow";
import LeadershipCoaching from "./pages/LeadershipCoaching";
import HowWeHelp from "./pages/HowWeHelp";
import BrandKit from "./pages/BrandKit";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import SpamLog from "./pages/SpamLog";
import NotFound from "./pages/NotFound";
import { CookieConsent } from "./components/saas/CookieConsent";
import { BookingGuard } from "./components/saas/BookingGuard";
import { ScrollToHash } from "./components/saas/SectionLink";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToHash />
        <BookingGuard />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/app" element={<AppPlans />} />
          <Route path="/intro-pricing-optin" element={<IntroPricingOptin />} />
          <Route path="/intro-pricing" element={<IntroPricing />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="/industries/:slug" element={<Industry />} />
          <Route path="/managed-crm" element={<ManagedCrm />} />
          <Route path="/build-in-house" element={<InHouseBuild />} />
          <Route path="/cro" element={<Cro />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/compare-crm" element={<CompareCrm />} />
          <Route path="/speed-to-lead" element={<SpeedToLead />} />
          <Route
            path="/crm-for-service-businesses"
            element={<CrmForServiceBusinesses />}
          />
          <Route
            path="/crm-pricing-australia"
            element={<CrmPricingAustralia />}
          />
          <Route
            path="/guides/how-to-get-more-clients"
            element={<HowToGetMoreClients />}
          />
          <Route
            path="/guides/consistent-leads-not-referrals"
            element={<ConsistentLeads />}
          />
          <Route path="/lead-generation" element={<LeadGeneration />} />
          <Route path="/quote-follow-up" element={<QuoteFollowUp />} />
          <Route
            path="/google-reviews-automation"
            element={<GoogleReviewsAutomation />}
          />
          <Route path="/booking-system" element={<BookingSystem />} />
          <Route
            path="/business-growth-consultant"
            element={<BusinessGrowthConsultant />}
          />
          <Route
            path="/consistent-lead-flow"
            element={<ConsistentLeadFlow />}
          />
          <Route
            path="/leadership-performance-coaching"
            element={<LeadershipCoaching />}
          />
          <Route path="/how-we-help" element={<HowWeHelp />} />
          <Route path="/brand-kit" element={<BrandKit />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/spam-log" element={<SpamLog />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <CookieConsent />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
