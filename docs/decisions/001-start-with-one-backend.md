# 001: Start with one backend

**Status:** accepted

**Context:** The final goal is microservices, but the service boundaries are not proven yet.

**Decision:** Build one Spring Boot application with separate modules, then split it from week 10.

**Consequences:** Faster progress at the start. Modules must not read each other's tables directly, so that they can be split later.
