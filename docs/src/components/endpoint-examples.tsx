"use client";

import type { ReactNode } from "react";

import { Heading } from "fumadocs-ui/components/heading";

interface EndpointExamplesProps {
  example: ReactNode;
}

/**
 * Renders the code examples section for an API endpoint with the same heading
 * and spacing as the other sections of the operation layout.
 */
export function EndpointExamples({ example }: EndpointExamplesProps) {
  return (
    <section className="devopness-examples flex min-w-0 flex-col gap-y-4">
      <div className="devopness-section-heading flex flex-wrap items-center gap-2 mt-10 mb-3 first:mt-0">
        <Heading as="h2" id="examples" className="my-0!">
          Examples
        </Heading>
      </div>
      {example}
    </section>
  );
}
