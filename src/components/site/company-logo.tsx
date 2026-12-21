'use client';

import { useState } from 'react';

type Props = { company: string; mark: string; logo?: string };

/**
 * Company logo in a uniform light chip. Logos live in public/images/logos/ and are referenced with a
 * relative path so they resolve under any deploy base path. Missing or failing logos fall back to the
 * company's initials, so a card never shows a broken image.
 */
export default function CompanyLogo({ company, mark, logo }: Props) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div className="company-mark" aria-hidden="true">
        {mark}
      </div>
    );
  }

  return (
    <div className="company-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt={`${company} logo`} loading="lazy" decoding="async" onError={() => setFailed(true)} />
    </div>
  );
}
