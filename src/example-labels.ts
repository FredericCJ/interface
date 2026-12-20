// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Short names shared by search and the Examples links. The order in the
// article comes from the rendered figures and exercises, not this index.
type Labels = Readonly<Record<string, string>>;
const catalogue: Readonly<Record<string, Labels>> = {
  'a-number-in-bits': {
    'word-interpretations': 'Four readings of a word',
    'four-bit-integers': 'Four-bit integers',
    'cancelling-three': 'Cancelling three in four bits',
    'four-bit-subtractor': 'Adder and subtractor',
    'moving-the-point': 'Moving the binary point',
    'word-inspector': 'IEEE 754 fields',
    'integer-rounding': 'Rounding integers',
    'binary32-addition': 'Binary32 addition',
  },
  'binary-adders': {
    'column-addition': 'Seven plus one',
    'half-adder-trace': 'Half adder trace',
    'full-adder-trace': 'Full adder trace',
    'carry-behaviours': 'Carry behaviours',
    'carry-chain': 'Carry chain',
    'timing-diagram': 'Timing diagram',
    'adder-exercise': 'Carry path exercise',
  },
  'c-data-models': {
    'type-widths': 'C type widths',
    'product-width': 'Multiplication across 4 GiB',
    'bitmap-header': 'Bitmap header bytes',
    'structure-layout': 'Structure padding',
    'structure-offsets': 'Member offsets and array stride',
  },
  'drive-capacity': {
    'drive-readings': 'Drive capacity in TB and TiB',
    'address-lines': 'Ten address lines',
  },
  'plain-text-rfcs': {
    'rfc-page-break': 'The first page break in RFC 2223',
    'port-fields': 'TCP port fields',
  },
  'therac-25-software-quality': {
    'accident-chronology': 'The six Therac-25 accidents',
    'accelerator-path': 'The double pass',
    'treatment-modes': 'Two treatment modes',
    'ready-display': 'The console and the machine',
    'protective-layers': 'Independent beam interlocks',
    'shared-memory': 'Shared request and private copy',
    'one-processor': 'Preemption on one core',
    'tyler-race': 'Two readings of MEOS',
    'event-order': 'Three positions for the edit',
    'torque-path': 'Torque limiter curves',
    'torque-snapshot': 'Six orders of reads and writes',
    'whole-command': 'One mutex, two scopes',
    'deadline-test': 'Three schedules on one core',
    'runnable-path': 'A command through AUTOSAR Classic',
    'sharing-choices': 'Ways to share a command',
    'late-reply': 'A late acknowledgement',
    'assurance-thread': 'From hazard to test',
    'release-review': 'Release review',
  },
  'verify-email-senders': {
    'sender-identities': 'Inspect the four identities',
    'exercise-1': 'Exercise 1 · Which domain supplies the policy?',
    'exercise-2': 'Exercise 2 · What changed in transit?',
    'exercise-3': 'Exercise 3 · Compare DMARC alignment',
    'exercise-4': 'Exercise 4 · Compare registration records',
    'registration-record': 'Inspect the registration record',
    'forward-confirmation': 'Forward-confirmed reverse DNS',
    'exercise-5': 'Exercise 5 · Follow the reply',
    'exercise-6': 'Exercise 6 · Read the response code',
    'exercise-7': 'Exercise 7 · Write a finding',
  },
};

export function examplesFor(article: string): Labels {
  return catalogue[article] ?? {};
}
