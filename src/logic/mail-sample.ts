// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// A single, fixed ASCII fixture with simple/simple canonicalization.
// No private key is distributed. Never use this as a parser for external mail.
const crlf = '\r\n';
export const publicKey = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAl+VW76rLLqt+SpmtrcrI9B1TOcm2SkIodjdGiAhPBiYFgwISI19vFD8KbGhGdTo8faW3dd4T893gSe/ZHlhX7O4hAKbc+31ZS017AeN97gW6huyQMMimUja5f2EHemDF/rbL2vC4IPjLmQK2EEpgSEszd6PxgMrbyeBjSqW0vQNBoF0CE9zD2Ztdu9kYkGMWoCgo+8xxaHT4CEOwuNOhXgoabIgkOwKJlCgD1mcQJPJyFLkGbOnsWacyXMPlBLNOcvAElDzJKoArH6ZIzvYpqf9xq5BKmn7fD6LkW/+MTtEq+k/XGcjIXbieEL9S3oRT5NxlTIYBhjNSX8EKKXCSUwIDAQAB';
export const bodyHash = 'xYj4fzDJb6OaZQtve2wbM57jaGYBLjvjcalnsCygmlk=';
export const signature = 'Fq/mnI7yBhQcwbWMZATxN+M+FJATTUUB+r5WZEDaS8Qpvm4KMoWPk55JYnDWwBC/bdjQS137eJqe6t7oDLGCcmX/OqBBt3ht3xmu7SwUCqOfj4BYmj/pH8x4+7BrEiEVaJLLNLPF42to60AAx8rpowYjB84CXgLi+yPsvU7Qy1sF178yTlyhqX6oOTfGSQfSs7U1aORpA40NvJg/LYuLO1tETqAkaNOTEWZmMaRW2xGYU2JSiacTFVUmQ+3/j6bO9OpX5mD3/LN/Z7L2dHPkBnLwd5S2hgcooed8s7IZyDRhvutcxEpF1y2eWi/chFkVskst9gSOliGroZ9y6qC/3Q==';
export const keyRecord = 'v=DKIM1; k=rsa; p=' + publicKey;
export const variants = ['Original', 'Change the time', 'Change the subject'] as const;

const trace = [
  'Return-Path: <bounce@post.example>',
  'Received: from smtp.post.example (smtp.post.example [192.0.2.44])',
  ' by mx.reader.example with ESMTPS for <guest@reader.example>;',
  ' Sun, 13 Dec 2026 08:00:03 +0000',
  'Authentication-Results: mx.reader.example;',
  ' spf=pass smtp.mailfrom=post.example;',
  ' dkim=pass header.d=meridian.example header.s=east;',
  ' dmarc=pass header.from=meridian.example',
].join(crlf);

const unsignedField = [
  'DKIM-Signature: v=1; a=rsa-sha256; c=simple/simple;',
  ' d=meridian.example; s=east;',
  ' h=from:to:reply-to:subject:date:message-id;',
  ' bh=' + bodyHash + ';',
  ' b=',
].join(crlf);

export function specimen(variant = 0) {
  const time = variant === 1 ? '18:00' : '19:00';
  const subject = variant === 2 ? 'Visit cancelled' : 'Visit confirmed';
  const headers = [
    'From: Meridian Observatory <visits@meridian.example>',
    'To: Guest <guest@reader.example>',
    'Reply-To: desk@booking.example',
    'Subject: ' + subject,
    'Date: Sun, 13 Dec 2026 08:00:00 +0000',
    'Message-ID: <visit-413@meridian.example>',
  ].join(crlf);
  const body = 'The visit starts at ' + time + ' UTC.' + crlf
    + 'Please reply with the visitor list.' + crlf;
  // RFC 6376 section 3.7. The DKIM field ends at b= here, without a final CRLF.
  const signed = headers + crlf + unsignedField;
  return { body, subject, signed };
}

export function messageSource() {
  const { signed, body } = specimen();
  return trace + crlf + signed + signature + crlf + crlf + body;
}

const decode = (value: string) => Uint8Array.from(atob(value), c => c.charCodeAt(0));
const encode = new TextEncoder();
const algorithm = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };

export async function checkSpecimen(variant: number) {
  const { signed, body } = specimen(variant);
  const key = await crypto.subtle.importKey('spki', decode(publicKey), algorithm, false, ['verify']);
  const digest = await crypto.subtle.digest('SHA-256', encode.encode(body));
  const calculated = btoa(String.fromCharCode(...new Uint8Array(digest)));
  const headersMatch = await crypto.subtle.verify(
    algorithm, key, decode(signature), encode.encode(signed),
  );
  return { calculated, bodyMatches: calculated === bodyHash, headersMatch };
}
