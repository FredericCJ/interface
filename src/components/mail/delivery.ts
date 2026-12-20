// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { messageSource } from '../../logic/mail-sample';

// The worked example has a single hop and fixed ASCII headers. Read only
// the supplied specimen, never an arbitrary message or a live resolver.
const message = messageSource();
const hop = /^Received: from (\S+) .*?\[([^\]]+)\]\)\r\n by (\S+) /m;
const [, sender, peer, receiver] = message.match(hop)!;
export const delivery = {
  sender,
  peer,
  receiver,
  author: message.match(/^From: .*<([^>]+)>/m)![1],
  envelope: message.match(/^Return-Path: <([^>]+)>/m)![1],
  signer: message.match(/^ d=([^;]+);/m)![1],
  reply: message.match(/^Reply-To: (\S+)/m)![1],
};
