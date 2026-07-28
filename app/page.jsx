import Nav from '@/components/site/Nav';
import Footer from '@/components/site/Footer';
import StickyCta from '@/components/site/StickyCta';

import Hero from '@/components/sections/Hero';
import WhoThisIsFor from '@/components/sections/WhoThisIsFor';
import Problem from '@/components/sections/Problem';
import ResponseTest from '@/components/sections/ResponseTest';
import SystemFlow from '@/components/sections/SystemFlow';
import Included from '@/components/sections/Included';
import Comparison from '@/components/sections/Comparison';
import Results from '@/components/sections/Results';
import Qualified from '@/components/sections/Qualified';
import Process from '@/components/sections/Process';
import Pricing from '@/components/sections/Pricing';
import Guarantee from '@/components/sections/Guarantee';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';

export default function Page() {
  return (
    <>
      <Nav />

      <main id="main">
        {/* 1 — Above the fold */}
        <Hero />

        {/* 2 — Qualify the reader */}
        <WhoThisIsFor />

        {/* 3 — Agitate the real problem */}
        <Problem />

        {/* 3b — Proof of competence before any ask */}
        <ResponseTest />

        {/* 4 — The mechanism */}
        <SystemFlow />

        {/* 5 — Deliverables */}
        <Included />

        {/* 6 — Why this is different */}
        <Comparison />

        {/* 7 — Numbers and (labelled) placeholder results */}
        <Results />

        {/* 7b — The billing definition, in writing */}
        <Qualified />

        {/* 8 — Timeline */}
        <Process />

        {/* 8b — Price transparency */}
        <Pricing />

        {/* 8c — Risk reversal */}
        <Guarantee />

        {/* 9 — Objection handling */}
        <Faq />

        {/* 10 — Close */}
        <FinalCta />
      </main>

      <Footer />
      <StickyCta />
    </>
  );
}
