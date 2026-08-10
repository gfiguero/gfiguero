## Garri Figueroa

Founder and CTO at **[Captalog](https://www.captalog.com)**. I build B2B SaaS for industries
where the field is offline, the stakes are physical, and the paperwork is a legal obligation.

15+ years shipping software, most of it as the person accountable for the whole stack —
architecture, infrastructure, and the parts nobody wants to own at 2am.

### What I'm building

**[Captalog](https://www.captalog.com)** — Offline-first platform for safety compliance in
construction, mining, and energy. Field teams run checklists and inspections on sites with no
connectivity; everything syncs when it can, and the audit trail has to hold up afterwards.

- Rails monolith serving both the web app and the mobile API — checklists, inspections, tasks,
  incidents, dashboards
- React Native (Expo) app built offline-first, not offline-tolerant: the local database is the
  source of truth until sync says otherwise
- Go CLI with OAuth2 and JSON output, so the platform is scriptable

**[Valopes](https://www.valopes.com)** — Carbon footprint measurement platform. Rails, IoT
ingestion, infrastructure as code on AWS.

### Stack

Ruby on Rails · React Native / Expo · TypeScript · Go · PostgreSQL · AWS (CloudFormation, S3,
CloudFront) · offline-first sync · IoT ingestion

Comfortable well below the application layer when a problem demands it — see below.

### Open source

I contribute where I hit real problems, not to farm activity.

**[uunicorn/python-validity#256](https://github.com/uunicorn/python-validity/pull/256)** —
Synaptics fingerprint sensors on Linux. Brought up a factory-empty `06cb:00b7` (`0xd51` silicon)
from zero flash partitions to working enrollment, then contributed the result as a positive
control for a `reset_blob` failure that had another contributor stuck for months, plus a fix for
a startup bug that permanently bricks the driver if a firmware upload is interrupted.

**[libfprint!626](https://gitlab.freedesktop.org/libfprint/libfprint/-/merge_requests/626)** —
Hardware-validated the native Validity/Synaptics driver on silicon its author had no access to,
and reported two blockers found in the process, including one affecting devices he had already
validated.

Both involved reading USB protocol traces, signed firmware blobs, and TLS handshakes against a
sensor with no public documentation.

### Contact

[captalog.com](https://www.captalog.com) · gfiguero@gmail.com
