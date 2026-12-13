// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Organizational domains are supplied for these fictional cases. Inferring
// them for live mail requires policy discovery per RFC 9989.
const observatory = 'meridian.example';
const vendor = 'post.example';
const subdomain = 'news.meridian.example';
const other = 'meridian-visits.example';

const identity = (domain: string, pass = true) => ({
  domain, pass, org: domain === subdomain ? observatory : domain,
});

export const cases = [
  { label: 'Original', from: observatory,
    spf: identity(vendor), dkim: identity(observatory),
    lesson: 'Only the observatory’s signature connects the author to this delivery.' },
  { label: 'Vendor only', from: observatory,
    spf: identity(vendor), dkim: identity(vendor),
    lesson: 'Both checks identify the vendor. Neither authenticates the visible author domain.' },
  { label: 'Subdomain', from: observatory,
    spf: identity(subdomain), dkim: identity(vendor),
    lesson: 'The envelope and author share an organisational domain. Only relaxed SPF alignment accepts this pair.' },
  { label: 'Forwarded', from: observatory,
    spf: identity(vendor, false), dkim: identity(observatory),
    lesson: 'The forwarding server failed SPF. The unmodified signature still establishes an aligned identity.' },
  { label: 'Similar name', from: other,
    spf: identity(other), dkim: identity(other),
    lesson: 'Both checks authenticate meridian-visits.example. The known observatory uses meridian.example.' },
];

export function evaluate(sample: typeof cases[number], strict: boolean) {
  function path(id: ReturnType<typeof identity>) {
    const aligned = (strict ? id.domain : id.org) === sample.from;
    return { ...id, aligned, qualifies: id.pass && aligned };
  }
  const spf = path(sample.spf);
  const dkim = path(sample.dkim);
  return { spf, dkim, passes: spf.qualifies || dkim.qualifies };
}
