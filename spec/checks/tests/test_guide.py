# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only
"""Exercise the public command and the model-to-review mapping offline."""
import json
from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import guide


def ids(report, section='practices'):
    return {item['id'] for item in report[section]}


class GuideTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.book = guide.Catalogue()

    def test_contrast_and_article_isolation(self):
        query = self.book.resolve('binary-adders', 'timing-diagram', theme=['dark'])
        self.assertTrue({'P067', 'P082', 'P083', 'P092', 'P099'} <= ids(query))
        self.assertFalse({'P084', 'P017', 'P059'} & ids(query))
        self.assertIn('D71', ids(query, 'readings'))
        rules = {r['ID']: r for r in query['requirements']}
        self.assertIn('IF-ADD-05', rules)
        self.assertEqual(rules['IF-CON-01']['Verification'], 'IV-CON')
        self.assertEqual(rules['IF-REC-04']['Level'], 'Advisory')
        self.assertNotIn('IF-ABI-01', rules)
        other = self.book.resolve('plain-text-rfcs', 'rfc-page-break')
        self.assertTrue({'P005', 'P059'} <= ids(other))
        self.assertNotIn('P067', ids(other))

    def test_articles_keep_their_own_requirements(self):
        for slug, family in [('drive-capacity', 'CAP'), ('plain-text-rfcs', 'RFC'),
                             ('binary-adders', 'ADD'), ('a-number-in-bits', 'NUM'),
                             ('c-data-models', 'ABI'), ('verify-email-senders', 'MAIL'),
                             ('therac-25-software-quality', 'SWQ')]:
            report = self.book.resolve(slug)
            rules = {r['ID'] for r in report['requirements']}
            self.assertEqual({rule.split('-')[1] for rule in rules
                              if rule in self.book.owners}, {family})
            self.assertIn('IF-TYP-03', rules)
            self.assertIn('P100', ids(self.book.resolve(
                slug, feature=['navigation'])))
        panel = self.book.resolve('drive-capacity', 'drive-readings')
        self.assertIn('IF-TYP-05', {r['ID'] for r in panel['requirements']})

    def test_software_quality_topics_stay_with_their_panels(self):
        slug = 'therac-25-software-quality'
        article = self.book.resolve(slug)
        self.assertEqual(len(article['briefs']), 18)
        self.assertEqual(len(article['sections']), 16)
        self.assertEqual({r['ID'] for r in article['requirements']
                          if r['Verification'] == 'IV-SWQ'},
                         {f'IF-SWQ-{number:02}' for number in range(1, 11)})
        self.assertTrue({f'D{i}' for i in range(75, 85)} <= ids(article, 'readings'))
        for figure, practice, source, unrelated in [
                ('tyler-race', 'P103', 'D75', 'P106'),
                ('shared-memory', 'P104', 'D78', 'P058'),
                ('torque-snapshot', 'P105', 'D78', 'P107'),
                ('deadline-test', 'P106', 'D81', 'P103'),
                ('runnable-path', 'P107', 'D79', 'P105'),
                ('late-reply', 'P108', 'D84', 'P103')]:
            with self.subTest(figure=figure):
                report = self.book.resolve(slug, figure)
                self.assertIn(practice, ids(report))
                self.assertIn(source, ids(report, 'readings'))
                self.assertNotIn(unrelated, ids(report))
        # Event order and task schedules are independent of signal clocks.
        for figure in ['one-processor', 'tyler-race', 'event-order',
                       'whole-command', 'deadline-test']:
            self.assertFalse({'P065', 'P066', 'P067', 'P099'} &
                             ids(self.book.resolve(slug, figure)), figure)
        proposal = self.book.resolve(topic=['software-quality'])
        self.assertIn('P109', ids(proposal))
        self.assertFalse(any(r['Verification'] == 'IV-SWQ'
                             for r in proposal['requirements']))

    def test_comments_cannot_supply_a_reading(self):
        commented = '/*\n    metadata <D01> sample : Digest\n*/'
        self.assertNotIn('D01', guide.uncomment(commented))
        url = '"https://example.org/path"'
        self.assertIn(url, guide.uncomment(url + ' // example'))

    def test_all_current_panels(self):
        for article, fragment in self.book.panels:
            query = self.book.resolve(article, fragment)
            self.assertEqual(len(query['briefs']), 1)
            self.assertFalse(query['warnings'])
            self.assertTrue(any('family=' in r['selector'] for r in query['practices']),
                            fragment)
            self.assertTrue({'P041', 'P049'} <= ids(query))
            for row in query['practices']:
                if row['evidence'] != 'project':
                    self.assertTrue(set(row['evidence'].split()) <= ids(query, 'readings'))
        self.assertNotIn('P061', ids(self.book.resolve(
            'a-number-in-bits', 'four-bit-integers')))

    def test_whole_article_folds_panel_results_without_cross_matching(self):
        query = self.book.resolve('binary-adders', topic=['networks'])
        self.assertIn('P018', ids(query))
        self.assertIn('P006', ids(query))
        timing = next(r for r in query['practices'] if r['id'] == 'P067')
        self.assertEqual(timing['panels'], ['timing-diagram'])
        self.assertTrue({'column-addition', 'half-adder-trace',
                         'full-adder-trace', 'carry-behaviours',
                         'carry-chain', 'timing-diagram', 'adder-exercise'}
                        <= {r['figure'] for r in query['briefs']})
        # Only the subtractor has a digital-logic topic in this article.
        numbers = self.book.resolve('a-number-in-bits')
        carry = next(r for r in numbers['practices'] if r['id'] == 'P061')
        self.assertEqual(carry['panels'], ['four-bit-subtractor'])

    def test_section_boundaries(self):
        slug = 'binary-adders'
        whole = self.book.resolve(slug)
        self.assertGreaterEqual(len(whole['sections']), 9)
        query = self.book.resolve(slug, section='when-can-i-trust-the-result')
        self.assertEqual(len(query['sections']), 1)
        self.assertEqual([b['figure'] for b in query['briefs']],
                         ['timing-diagram'])
        self.assertTrue({'P067', 'P097', 'P099', 'P100'} <= ids(query))
        query = self.book.resolve(slug, section='carry-and-signed-overflow')
        self.assertFalse(query['briefs'])
        self.assertNotIn('P041', ids(query))
        self.assertNotIn('P067', ids(query))

    def test_broken_review_indexes(self):
        for name, field, invalid in [
                ('Sections', 'section', '#wrong'),
                ('Sections', 'article', 'unknown'),
                ('Figures', 'kind', 'trace\tlive'),
                ('Figures', 'provenance', 'measured'),
                ('Figures', 'alternatives', 'Same / Same')]:
            original = guide.register

            def broken(index, fields=None):
                rows = original(index, fields)
                if index == name:
                    rows[0][field] = invalid
                return rows

            with self.subTest(name=name, field=field), patch.object(
                    guide, 'register', broken), self.assertRaises(ValueError):
                guide.Catalogue()

    def test_static_media_and_script_states(self):
        self.assertNotIn('P086', ids(self.book.resolve(medium=['print'])))
        self.assertIn('P086', ids(self.book.resolve(scripts=['off'])))
        for arg in (dict(medium=['print']), dict(scripts=['off'])):
            query = self.book.resolve('binary-adders', 'timing-diagram', **arg)
            self.assertIn('P091', ids(query))
            self.assertFalse({'P048', 'P092', 'P099'} & ids(query))
            if 'medium' in arg:
                self.assertIn('P093', ids(query))
                self.assertNotIn('P084', ids(query))
        self.assertNotIn('P093', ids(self.book.resolve(medium=['print'])))
        self.assertNotIn('P006', ids(self.book.resolve(form=['home'])))

    def test_prediction_and_playback_follow_the_task(self):
        still = self.book.resolve('plain-text-rfcs', 'port-fields')
        trace = self.book.resolve('binary-adders', 'half-adder-trace')
        live = self.book.resolve('therac-25-software-quality', 'torque-snapshot')
        self.assertIn('P026', ids(still))
        self.assertNotIn('P092', ids(still))
        for query in (trace, live):
            self.assertTrue({'P026', 'P092', 'P098'} <= ids(query))
        for article in self.book.articles:
            wide = self.book.resolve(article, feature=['prose'], width=['wide'])
            self.assertIn('P102', ids(wide))
            index = self.book.resolve(article, feature=['navigation'])
            self.assertNotIn('P102', ids(index))
            self.assertIn('P100', ids(index))

    def test_new_and_unknown_subjects(self):
        query = self.book.resolve(topic=['computer-arithmetic', 'digital-logic'],
                                  task=['compare'], family=['truth-table'])
        self.assertIn('P061', ids(query))
        self.assertFalse(set(self.book.owners) & {r['ID'] for r in query['requirements']})
        query = self.book.resolve(topic=['photometry'])
        self.assertIn('photometry', query['warnings'][0])
        self.assertIn('P086', ids(query))
        self.assertIn('IF-CON-01', {r['ID'] for r in query['requirements']})

    def test_invalid_inputs(self):
        for options in [dict(figure='timing-diagram'),
                        dict(section='the-full-adder'),
                        dict(article='plain-text-rfcs', section='the-full-adder'),
                        dict(article='binary-adders', section='the-full-adder',
                             figure='timing-diagram'),
                        dict(article='c-data-models', figure='timing-diagram'),
                        dict(article='binary-adders', feature=['listing']),
                        dict(article='drive-capacity', feature=['prose figure']),
                        dict(task=['compare predict']), dict(topic=['']),
                        dict(medium=['print'], theme=['dark']),
                        dict(medium=['projection'], scripts=['on'])]:
            with self.subTest(options=options), self.assertRaises(ValueError):
                self.book.resolve(**options)
        for invalid in ['task=none', 'unknown=any', 'family=circuit feature=listing',
                        'theme=dark theme=light', 'theme=dark medium=print',
                        'medium=print scripts=on', 'medium=projection width=narrow']:
            with self.subTest(selector=invalid), self.assertRaises(ValueError):
                guide.selector(invalid, self.book.facets)

    def test_broken_relationships(self):
        for field, broken in [('target', 'Wrong'), ('evidence', 'D99'),
                              ('related', 'IF-UNKNOWN-00')]:
            records = list(guide.annotations())
            next(r for kind, r in records if kind == 'Practice')[field] = broken
            with patch.object(guide, 'annotations', return_value=records):
                with self.assertRaises(ValueError):
                    guide.Catalogue()

    def test_public_json(self):
        def invoke(*args):
            result = subprocess.check_output(
                [sys.executable, '-B', guide.__file__, '--json', *args])
            return json.loads(result)
        self.assertEqual(invoke('--source', 'D49')['standing'], 'changed')
        self.assertIn('IF-', invoke('--practice', 'P067')['related'])
        article, section = 'binary-adders', 'the-full-adder'
        self.assertIn(section, invoke('--list')['sections'][article])
        query = invoke('--article', article, '--section', section)
        self.assertEqual(query['sections'], [self.book.sections[article, section]])
        self.assertEqual(query['briefs'], [self.book.panels[
            article, 'full-adder-trace']])
        query = invoke('--topic', 'computer-arithmetic', '--task', 'compare')
        self.assertIn('P022', ids(query))
        self.assertIn('D72', ids(query, 'readings'))
