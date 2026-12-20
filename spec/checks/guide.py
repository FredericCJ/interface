# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""Read the controlled SysML annotations directly. No generated rules database."""
import argparse
import csv
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
PACKAGES = ('22_Authoring', '23_Reading', '24_Workshop')
# This is the editorial annotation convention, not a general SysML parser.
BLOCK = re.compile(
    r'^    metadata <([A-Z]\d+)> \w+ : (\w+)\s+about ([\w:]+) \{\n'
    r'(.*?)^    \}', re.M | re.S)
FIELD = re.compile(r'^        :>> (\w+) =\s+("(?:[^"\\]|\\.)*");$', re.M)
TOKENS = re.compile(r'"(?:[^"\\]|\\.)*"|//[^\n]*|/\*.*?\*/', re.S)
SHAPES = {
    'Facet': 'dimension choices',
    'ArticleProfile': 'slug subjects forms features',
    'Focus': 'selector related',
    'Digest': ('citation locator observation caution application related '
               'subjects tasks standing address'),
    'Practice': 'heading selector technique rationale inspection related evidence',
}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def register(name):
    with (ROOT / (name + '.csv')).open(encoding='utf-8', newline='') as f:
        next(f)
        next(f)
        return list(csv.DictReader(f))


def uncomment(source):
    # Keep quoted URLs and discard complete comment bodies before matching.
    return TOKENS.sub(lambda m: m[0] if m[0][0] == '"' else '', source)


def annotations():
    seen = set()
    for name in PACKAGES:
        source = (ROOT / 'model' / (name + '.sysml')).read_text(encoding='utf8')
        source = uncomment(source)
        blocks = BLOCK.findall(source)
        require(len(blocks) == len(re.findall(r'^\s*metadata\s*<', source, re.M)),
                'Unrecognised annotation in ' + name)
        for key, kind, target, body in blocks:
            require(key not in seen, 'Repeated annotation ' + key)
            seen.add(key)
            pairs = FIELD.findall(body)
            fields = {k: " ".join(json.loads(v, strict=False).split()) for k, v in pairs}
            require(kind in SHAPES and set(fields) == set(SHAPES[kind].split())
                    and not FIELD.sub('', body).strip()
                    and len(pairs) == len(fields)
                    and all(v.strip() for v in fields.values()),
                    'Check annotation fields in ' + key)
            yield kind, dict(fields, id=key, target=target)


def selector(value, facets):
    if value == '*':
        return {}
    terms = {}
    for term in value.split():
        key, _, choices = term.partition('=')
        options = choices.split('|')
        require(key in facets and key not in terms and len(set(options)) == len(options)
                and set(options) <= set(facets[key]), 'Invalid selector ' + value)
        terms[key] = options
    if 'screen' not in terms.get('medium', ['screen']):
        require(not ({'theme', 'width'} & terms.keys()) and
                'off' in terms.get('scripts', ['off']),
                'Incompatible static proof in ' + value)
    require(not (terms.keys() & {'kind', 'family'} and
                 'figure' not in terms.get('feature', ['figure'])),
            'A panel requires feature=figure in ' + value)
    return terms


def matches(terms, context):
    return all(set(options).intersection(context.get(key, []))
               for key, options in terms.items())


def verify_words(words, choices, label):
    parts = words.split()
    require(parts and len(set(parts)) == len(parts) and set(parts) <= set(choices),
            f'{label} references an unknown or repeated value in {words}')


class Catalogue:
    def __init__(self):
        items = list(annotations())

        def collect(kind, field='id'):
            rows = [r for k, r in items if k == kind]
            result = {r[field]: r for r in rows}
            require(rows and len(result) == len(rows), 'Missing or duplicate ' + kind)
            return result

        self.facets = {k: r['choices'].split()
                       for k, r in collect('Facet', 'dimension').items()}
        self.articles = collect('ArticleProfile', 'slug')
        self.readings = collect('Digest')
        self.practices = collect('Practice')
        self.rules = {r['ID']: r for r in register('Requirements')}
        self.cases = {r['ID']: r for r in register('Verification')}
        self.panels = {}
        self.focus = {}
        self.scopes = {}
        for kind, row in items:
            key = row['id']
            if 'related' in row:
                verify_words(row['related'], self.rules, key)
                lead = self.rules[row['related'].split()[0]]
                require(lead['Qualified usage'].replace('.', '::') == row['target'],
                        'Broken about link ' + key)
            if 'selector' in row:
                terms = selector(row['selector'], self.facets)
                if kind == 'Focus':
                    for rule in row['related'].split():
                        require(rule not in self.focus, 'Ambiguous focus ' + rule)
                        self.focus[rule] = terms
                else:
                    self.scopes[key] = terms
            for name, dim in [('subjects', 'topic'), ('tasks', 'task'),
                              ('features', 'feature'), ('forms', 'form')]:
                if name in row and not (kind == 'Digest' and row[name] == '*'):
                    verify_words(row[name], self.facets[dim], key)
            if kind == 'Practice' and row['evidence'] != 'project':
                verify_words(row['evidence'], self.readings, key)
                require(all(self.readings[d]['standing'] != 'unverified'
                            for d in row['evidence'].split()),
                        'Unverified source used for ' + key)
            if kind == 'Digest':
                require(row['standing'] in ('verified', 'partial', 'changed', 'unverified'),
                        'Unknown source status ' + key)
                require(row['address'] == 'print' or
                        all(url.startswith('https://') for url in row['address'].split()),
                        'Invalid source address ' + key)

        self.owners = {}
        for slug, article in self.articles.items():
            group = '.'.join(article['target'].rsplit('::', 1))
            leaves = [k for k, r in self.rules.items()
                      if r['Qualified usage'].rsplit('.', 1)[0] == group]
            require(leaves, 'Unknown article scope ' + slug)
            for rule in leaves:
                require(rule not in self.owners and rule not in self.focus,
                        'Ambiguous article scope ' + rule)
                self.owners[rule] = slug

        for panel in register('Figures'):
            pair = (panel['article'], panel['figure'])
            require(pair[0] in self.articles and pair not in self.panels,
                    'Unknown article or duplicate figure ' + str(pair))
            for dim, field in [('topic', 'topics'), ('task', 'tasks'),
                               ('kind', 'kind'), ('family', 'family')]:
                verify_words(panel[field], self.facets[dim], str(pair))
            self.panels[pair] = panel

    def contexts(self, article=None, figure=None, **options):
        require(not article or article in self.articles, 'Unknown article ' + str(article))
        profile = self.articles.get(article, {})
        require(not figure or (article, figure) in self.panels,
                'Specify an existing --article and --figure pair')
        context = {k: v for k, v in options.items() if v}
        for dim, values in context.items():
            require(dim in self.facets, 'Unknown dimension ' + dim)
            require(all(re.fullmatch('[a-z0-9]+(-[a-z0-9]+)*', x) for x in values),
                    f'Use one slug per --{dim} and repeat the option to combine')
            if dim != 'topic':
                verify_words(' '.join(values), self.facets[dim], dim)
        if article:
            require(not context.keys() & {'form', 'family', 'kind'},
                    'Use --figure to select a panel of an existing article')
            context['form'] = profile['forms'].split()
        else:
            context.setdefault('form', ['tutorial'])
        screen = context.setdefault('medium', ['screen']) == ['screen']
        if screen:
            context.setdefault('theme', ['light'])
            context.setdefault('scripts', ['on'])
        else:
            require('theme' not in context and 'width' not in context and
                    context.get('scripts', ['off']) == ['off'],
                    'Print and projection use static proofs without a screen theme')
            context['scripts'] = ['off']
        context['topic'] = list(dict.fromkeys(profile.get('subjects', '').split()
                                              + context.get('topic', [])))
        if figure or context.keys() & {'family', 'kind'}:
            require(context.get('feature', ['figure']) == ['figure'],
                    'A panel requires --feature figure')
            context['feature'] = ['figure']
        elif article:
            context.setdefault('feature', profile['features'].split())
            verify_words(' '.join(context['feature']), profile['features'].split(), article)
        elif context['form'][0] in ('home', 'index'):
            context.setdefault('feature', ['navigation', 'cover'])
        else:
            context.setdefault('feature', ['prose'])

        panels = [r for (slug, name), r in self.panels.items()
                  if article == slug and (not figure or figure == name)
                  and 'figure' in context['feature']]
        result = []
        if not panels or len(context['feature']) > 1:
            main = dict(context)
            main.setdefault('task', ['understand'])
            if panels:
                main['feature'] = [x for x in main['feature'] if x != 'figure']
            result.append(main)
        for panel in panels:
            # Combine selectors within a single panel, never across siblings.
            row = dict(context, feature=['figure'], kind=[panel['kind']],
                       family=[panel['family']], figure=[panel['figure']])
            row['topic'] = list(dict.fromkeys(context['topic'] + panel['topics'].split()))
            row.setdefault('task', panel['tasks'].split())
            result.append(row)
        return result, panels

    def resolve(self, article=None, figure=None, **options):
        contexts, panels = self.contexts(article, figure, **options)
        warnings = []
        for term in contexts[0]['topic']:
            if term not in self.facets['topic']:
                warnings.append('Unclassified topic ' + term + '. Review coverage manually.')
        practices = []
        sources = set()
        for key, terms in self.scopes.items():
            active = [c for c in contexts if matches(terms, c)]
            if not active:
                continue
            row = self.practices[key]
            practices.append(dict(row, panels=[c['figure'][0] for c in active if 'figure' in c]))
            if row['evidence'] != 'project':
                sources.update(row['evidence'].split())
        for key, row in self.readings.items():
            terms = {k: row[v].split() for k, v in [('topic', 'subjects'), ('task', 'tasks')]
                     if row[v] != '*'}
            if any(matches(terms, c) for c in contexts):
                sources.add(key)
        # The guide ranks work for review. Even filtered obligations remain
        # in the full baseline and retain their original textual conditions.
        rules = [r for k, r in self.rules.items()
                 if (k not in self.owners or self.owners[k] == article)
                 and (k not in self.focus or any(matches(self.focus[k], c) for c in contexts))]
        cases = sorted({r['Verification'] for r in rules})
        return dict(article=article, contexts=contexts, warnings=warnings,
                    briefs=panels, practices=practices, requirements=rules,
                    verification=[self.cases[k] for k in cases],
                    readings=[self.readings[k] for k in sorted(sources)])


def reading(row):
    print(f"\n{row['id']}  {row['citation']}  [{row['standing']}]")
    print(row['locator'])
    if row['address'] != 'print':
        print(row['address'])
    for label, key in [('Observation', 'observation'), ('Limit', 'caution'),
                       ('Interface', 'application')]:
        print(f"  {label}    {row[key]}")
    print('  Related   ', row['related'])


def practice(row):
    print(f"\n{row['id']}  {row['heading']}  [{row['selector']}]")
    print(row['technique'])
    print('  Why      ', row['rationale'])
    print('  Review   ', row['inspection'])
    print('  Basis    ', row['related'], ' / ', row['evidence'])


def show(report, full):
    for warning in report['warnings']:
        print('Review needed —', warning)
    print('Interface_   ', report['article'] or 'Proposed work')
    summary = {}
    for context in report['contexts']:
        for key, values in context.items():
            if key != 'figure' and values:
                summary.setdefault(key, set()).update(values)
    print('   '.join(k + '=' + ','.join(sorted(v)) for k, v in summary.items()))
    for brief in report['briefs']:
        print(f"\n#{brief['figure']}  {brief['claim']}")
        if full or len(report['briefs']) == 1:
            for key in ['risk', 'data', 'encodings', 'alternatives', 'check']:
                print(f"  {key.capitalize():13} {brief[key]}")
    print('\nEditorial review')
    for row in report['practices']:
        if full:
            practice(row)
        else:
            print(f"  {row['id']}  {row['heading']}  [{row['evidence']}]")
    print('\nReview by verification case   ·   IF-BASE remains in force')
    for case in report['verification']:
        rows = [r for r in report['requirements'] if r['Verification'] == case['ID']]
        print(f"  {case['ID']:10} {rows[0]['Level']:10} {case['Concern']}")
        if full:
            for r in rows:
                print('   ', r['ID'], r['Requirement'], r['Required condition'])
            print('   ', case['Procedure'])
    if full:
        for row in report['readings']:
            reading(row)
    else:
        print('\nRelated reading   ', ' '.join(r['id'] for r in report['readings']))
        print('Use --practice P001 or --source D01 to inspect a record.')
        print('Use --full for methods, evidence and individual checks.')


def main():
    book = Catalogue()
    parser = argparse.ArgumentParser(
        prog='./scripts/interface guide', allow_abbrev=False,
        description='Find editorial methods and checks for a work in progress.')
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--list', action='store_true', help='show profiles and choices')
    mode.add_argument('--source', choices=book.readings, metavar='ID')
    mode.add_argument('--practice', choices=book.practices, metavar='ID')
    parser.add_argument('--article', choices=book.articles)
    parser.add_argument('--figure', help='fragment ID within --article')
    for dim, values in book.facets.items():
        if dim in ('topic', 'task', 'feature'):
            parser.add_argument('--' + dim, action='append', help='repeat to combine')
        else:
            parser.add_argument('--' + dim, choices=values, nargs=1)
    parser.add_argument('--full', action='store_true')
    parser.add_argument('--json', action='store_true')
    args = parser.parse_args()
    options = {k: getattr(args, k) for k in book.facets if getattr(args, k)}
    if args.list or args.source or args.practice:
        if options or args.article or args.figure:
            parser.error('Query a context or look up an individual record separately')
    if args.list:
        result = dict(book.facets, articles={
            a: [f for slug, f in book.panels if slug == a] for a in book.articles})
        if not args.json:
            for key, values in book.facets.items():
                print(f'--{key:10}', ' '.join(values))
            for slug, panels in result['articles'].items():
                print(f"\n{slug}   {' '.join(panels)}")
            return
    elif args.source:
        result = book.readings[args.source]
        if not args.json:
            return reading(result)
    elif args.practice:
        result = book.practices[args.practice]
        if not args.json:
            return practice(result)
    else:
        try:
            result = book.resolve(args.article, args.figure, **options)
        except ValueError as error:
            parser.error(str(error))
        if not args.json:
            return show(result, args.full)
    print(json.dumps(result, indent=2, ensure_ascii=False))


if __name__ == '__main__':
    main()
