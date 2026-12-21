// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Published heading fragment → current heading slug, scoped to the article.
// When moving a section, point each of its former slugs straight to it.
export const headingAliases = new Map<string, Record<string, string>>([
  ['a-number-in-bits', {
    'unsigned-integers': 'how-much-is-one-bit-worth',
    'a-sign-bit-and-two-zeros': 'can-i-give-the-top-bit-to-the-sign',
    'deriving-twos-complement': 'which-four-bits-cancel-three',
    'why-invert-and-add-one': 'where-the-extra-one-comes-from',
    'give-the-msb-a-negative-weight': 'reading-a-negative-weight',
    'subtraction-on-the-same-adder': 'how-does-the-adder-subtract',
    'borrow-and-overflow-answer-different-questions':
      'when-a-borrow-is-harmless',
    'where-does-the-point-go': 'how-do-i-store-a-quarter',
    'the-bit-we-get-for-free':
      'why-do-23-fraction-bits-give-24-bits-of-precision',
    'encode-1325-by-hand': 'packing-minus-thirteen-and-a-quarter',
    'the-two-reserved-exponents': 'where-did-negative-zero-come-from',
    'getting-to-zero-gradually': 'the-last-step-before-zero',
    'converting-a-value-and-reinterpreting-its-bits':
      'which-instruction-preserves-the-bits',
    'why-bring-back-negative-zero': 'reading-the-sign-of-zero',
    'when-adding-one-does-nothing': 'how-can-a-counter-stop-at-16777216',
    'what-an-fpu-actually-does':
      'what-has-to-happen-before-two-significands-can-add',
    'what-happens-to-the-bits-shifted-out': 'which-discarded-bits-matter',
    'do-we-need-dedicated-hardware': 'where-does-the-arithmetic-run',
    'back-to-the-register': 'how-would-you-change-the-sign-of-this-word',
  }],
  ['binary-adders', {
    'one-column-two-weights': 'what-reaches-the-eights-column',
    'why-an-ordinary-or-fails': 'which-row-rules-out-or',
    'where-the-missing-half-went': 'the-same-two-inputs-give-different-sums',
    'three-ways-to-handle-a-carry': 'when-does-a-carry-get-through',
    'three-experiments': 'four-experiments-with-four-bits',
    'three-experiments-with-four-bits': 'four-experiments-with-four-bits',
    'why-a-single-wire-per-boundary-suffices':
      'why-one-wire-suffices-at-every-boundary',
    'how-long-does-a-carry-take': 'when-can-i-trust-the-result',
    'reading-the-trace': 'two-different-readings-of-twelve',
    'the-cost-of-width': 'the-cost-of-one-more-bit',
    'beyond-the-ripple': 'looking-ahead-across-two-columns',
  }],
  ['c-data-models', {
    'reading-the-initials': 'what-the-letters-in-lp64-mean',
    'who-decides': 'who-chooses-the-width-of-a-long',
    'the-missing-bit': 'where-the-product-loses-a-bit',
    'a-comparison-can-change-too': 'when-is-minus-one-greater-than-one',
    'three-layouts-for-one-structure': 'how-padding-changes-an-array',
  }],
  ['drive-capacity', {
    'two-ways-to-count-the-same-bytes': 'how-many-bytes-make-a-terabyte',
    'how-1024-came-to-mean-a-thousand': 'why-the-label-survived',
    'a-file-you-can-check': 'three-readings-of-one-file',
  }],
  ['plain-text-rfcs', {
    'a-byte-that-moves-paper': 'what-the-printer-sees',
    'why-the-columns-mattered': 'when-a-space-carries-information',
    'the-page-breaks-went-away': 'count-the-page-breaks',
  }],
  ['verify-email-senders', {
    'start-at-the-receiving-end': 'what-did-my-provider-see',
    'read-a-dns-answer': 'read-one-dns-record',
    'spf-checks-the-connecting-ip': 'which-domain-passed-spf',
    'dkim-checks-the-signed-content':
      'did-the-signer-choose-that-reply-address',
    'dmarc-connects-the-domains': 'which-pass-counts-for-dmarc',
    'who-registered-the-domain': 'who-holds-the-reply-domain',
    'hostnames-mx-and-blocklists': 'does-the-host-name-lead-back-to-the-peer',
    'what-dnssec-protects': 'how-far-can-i-trust-a-dns-answer',
    'arc-forwarding-and-bimi-logos': 'what-survives-forwarding',
    'dane-and-mta-sts-on-the-right-hop': 'which-server-receives-my-reply',
    'make-the-decision': 'would-i-send-the-list',
  }],
]);
