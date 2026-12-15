"use client";

import { Page, PageHead, Phone } from "@/components/ui";

export default function QuizError({ reset }: { error: Error; reset: () => void }) {
  return (
    <Page>
      <PageHead title="Something went wrong on our side">
        <p>Your answers were not sent anywhere. Try again, or talk to a person.</p>
      </PageHead>
      <button type="button" onClick={reset} className="btn-primary">Try again</button>
      <p className="mt-6">For Medi-Cal and CalFresh, call <Phone n="1-877-847-3663" />. For local help, call <Phone n="2-1-1" />.</p>
    </Page>
  );
}
