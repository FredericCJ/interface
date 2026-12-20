# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only

FROM node:24-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       ca-certificates chromium fonts-liberation \
    && rm -rf /var/lib/apt/lists/*

ENV ASTRO_TELEMETRY_DISABLED=1 \
    CHROMIUM_PATH=/usr/bin/chromium
WORKDIR /workspace
RUN chown node:node /workspace
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund && npm cache clean --force
