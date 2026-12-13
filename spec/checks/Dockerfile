# SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
# SPDX-License-Identifier: AGPL-3.0-only

FROM eclipse-temurin:21-jdk-noble@sha256:43151467884a80872f6b3683c08969a8d07188ce3d0c357da52bb7e931c350c1

RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 curl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# The kernel archive includes the language processor and standard libraries.
# No Jupyter server or third-party binaries are required in the repository.
ENV PILOT=/opt/pilot
RUN set -eu; \
    curl -fLsS --retry 3 -o /tmp/pilot.zip \
      https://github.com/Systems-Modeling/SysML-v2-Pilot-Implementation/releases/download/2026-04/jupyter-sysml-kernel-0.59.0.zip; \
    echo '1ef7e89abebbc008c5c2707f8b2f34630b3ab971de7b38f6d0240da6f461a828  /tmp/pilot.zip' | sha256sum -c -; \
    python3 -m zipfile -e /tmp/pilot.zip /tmp/kernel; \
    mv /tmp/kernel/sysml "$PILOT"; \
    test -d "$PILOT/sysml.library/Kernel Libraries"; \
    test -f "$PILOT/sysml.library/Systems Library/Requirements.sysml"; \
    rm -rf /tmp/kernel /tmp/pilot.zip

WORKDIR /spec
