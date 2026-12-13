// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import type { APIRoute } from 'astro';
import { messageSource } from '../../logic/mail-sample';

export const GET: APIRoute = () => new Response(messageSource(), {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
