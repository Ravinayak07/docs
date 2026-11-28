# System Design Roadmap — Basic to Advanced (Free Resources)

> **Who this is for:** A beginner who wants to become good at system design for building real scalable systems.
> **Constraint honored:** Every core resource here is **free**. No paid platforms (no paid Educative / ByteByteGo / Grokking courses). A few flagship *paid* books are mentioned only as optional, clearly marked.
> **Format:** A mix of **videos**, **books/articles**, and **hands-on projects** at every stage.
>
> ✅ = link was fact-checked and verified live during research (2026-08-19).
> ⚠️ = commonly recommended and reputable, but not individually verified in this research — check the link before relying on it.

---

## How to use this roadmap

1. **Go breadth-first, then depth.** Do a fast pass over Phases 0–2 to get the vocabulary, *then* loop back for depth. Don't try to master each topic before moving on.
2. **Build something at every phase.** Reading about a load balancer and *running* one behind two servers are different kinds of knowledge. The hands-on projects are not optional.
3. **Keep a notebook.** For every concept, write one line: *what problem does it solve, and what does it cost?* That trade-off framing is exactly what interviewers reward.
4. **Suggested pace:** ~3–5 months part-time. Phase 0 (2–4 wks) → Phase 1 (3–4 wks) → Phase 2 (2 wks) → Phase 3 (3–4 wks) → Phase 4 (ongoing) → Phase 5 (2–3 wks, overlaps everything) → Phase 6 (ongoing).

### Two repos to keep open the entire time (your "textbook")
- ✅ **donnemartin/system-design-primer** — https://github.com/donnemartin/system-design-primer — the single best free anchor. Covers load balancers, caching, CDNs, SQL/NoSQL, replication, sharding, message/task queues, CAP; ships worked interview problems *with* diagrams and code; and includes a study guide (short/medium/long timelines) plus a 4-step interview method.
- ✅ **ashishps1/awesome-system-design-resources** — https://github.com/ashishps1/awesome-system-design-resources — a clean beginner→advanced topic spine, a curated list of 10 must-read papers, and interview questions tiered Easy/Medium/Hard.

---

## Phase 0 — Prerequisites (foundations you'll lean on forever)

**Why it matters:** System design is applied CS. If you don't understand how a disk seek, a TCP handshake, a thread lock, or a database index actually works, every higher-level decision becomes guesswork. Beginners who skip this plateau fast.

### What to learn
- **Networking:** OSI model, DNS, TCP vs UDP, HTTP/HTTPS, TLS, what a "request" physically does.
- **Operating systems:** processes/threads, concurrency (locks, condition variables), scheduling, memory/paging, file systems & I/O.
- **Databases (internals):** how storage, indexes (B-trees/hashing), transactions (ACID), and query execution actually work.

### Resources
- ✅ **Teach Yourself CS** (curated free CS path — names the *single best* free book + course per subject): https://teachyourselfcs.com/
- ✅ **OSTEP — Operating Systems: Three Easy Pieces** (permanently-free textbook; structured around *virtualization, concurrency, persistence*): https://pages.cs.wisc.edu/~remzi/OSTEP/
- ✅ **CMU 15-445/645 — Intro to Database Systems** (Andy Pavlo; open materials, hands-on Bustub labs): https://15445.courses.cs.cmu.edu/
- ✅ **CMU 15-445 lectures on YouTube (Fall 2025 playlist):** https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5
- ⚠️ **Computer Networking: A Top-Down Approach** (Kurose & Ross) companion site + lecture videos — standard free-ish networking intro.

### 🔨 Hands-on projects
- Build a tiny **HTTP server from scratch** (any language) that serves a file — observe the request line-by-line with `curl -v`.
- Write a **multi-threaded counter** with and without a lock; watch the race condition appear, then fix it.
- In any SQL database, create a table, run a query, `EXPLAIN` it, add an index, and `EXPLAIN` again — *see* the plan change.

---

## Phase 1 — Core building blocks (the "Lego bricks" of every system)

**Why it matters:** Almost every real system and every interview answer is assembled from the same ~10 components. Once you know each brick's job and cost, you can compose them fluently.

### What to learn (and the one-line "why")
| Building block | What problem it solves |
|---|---|
| **Load balancers (L4 vs L7)** | Spread traffic; remove single points of failure |
| **Reverse proxies / API gateways** | One front door: routing, TLS, auth, rate limiting |
| **Caching (cache-aside, write-through, write-behind)** | Cut latency & DB load; the eviction/staleness trade-off |
| **CDNs (push vs pull)** | Serve static/edge content close to users |
| **SQL vs NoSQL** (key-value, document, wide-column) | Match data model & consistency needs to workload |
| **Replication (leader-follower, multi-leader)** | Read scaling + availability; introduces lag |
| **Sharding / partitioning** | Write scaling beyond one machine; introduces routing & rebalancing |
| **Message queues & task queues** (pub/sub) | Decouple producers/consumers; absorb spikes; async work |
| **Consistent hashing** | Distribute keys so adding/removing nodes moves few keys |
| **Logging, metrics, monitoring** | You can't operate what you can't see |

### Resources
- ✅ **system-design-primer** — the building-blocks sections are the core reading: https://github.com/donnemartin/system-design-primer
- ✅ **awesome-system-design-resources** — Core Concepts, Networking, Database, Caching, Async sections: https://github.com/ashishps1/awesome-system-design-resources
- ✅ **roadmap.sh — System Design** (visual, ordered component map — great for sequencing): https://roadmap.sh/system-design
- ✅ **GeeksforGeeks — System Design Tutorial** (free hub, one article per building block): https://www.geeksforgeeks.org/system-design/system-design-tutorial/
- ⚠️ **Gaurav Sen — System Design playlist (YouTube)** — the classic beginner-friendly visual intro to load balancing, sharding, caching, message queues.
- ⚠️ **Hussein Nasser (YouTube)** — deep, practical backend/networking/database engineering explainers.

### 🔨 Hands-on projects
- Run **two backend instances behind NGINX** as a load balancer locally (Docker Compose). Kill one; watch traffic fail over.
- Add **Redis as a cache-aside layer** in front of a database endpoint; measure latency before/after.
- Stand up **RabbitMQ or Kafka** and build a producer → queue → consumer pipeline for a "send email" task.
- Take one table and **shard it by user-id hash** across two database instances; write the routing logic yourself.

---

## Phase 2 — Scalability & reliability concepts

**Why it matters:** This is the *reasoning layer*. Interviewers don't want components listed — they want you to explain the trade-offs when you combine them under load and failure.

### What to learn
- **Scaling:** vertical vs horizontal; stateless services; the "scale the design" step.
- **CAP theorem** and why partition tolerance isn't optional in a distributed system → you're really choosing **C vs A** during a partition.
- **Consistency models:** strong / linearizable vs **eventual** consistency (and read-your-writes, monotonic reads in between).
- **Availability:** redundancy, failover, "nines," health checks.
- **Fault tolerance:** replication, retries, timeouts, idempotency, graceful degradation, avoiding single points of failure.
- **Back-of-the-envelope estimation:** QPS, storage, bandwidth, latency numbers every engineer should know.

### Resources
- ✅ **GeeksforGeeks — CAP Theorem in System Design:** https://www.geeksforgeeks.org/system-design/cap-theorem-in-system-design/
- ✅ **system-design-primer** — CAP, consistency patterns, availability patterns, and "Powers of two / latency numbers" tables: https://github.com/donnemartin/system-design-primer
- ✅ **GeeksforGeeks — Complete Roadmap to Learn System Design** (its High-Level-Design chapter maps availability, consistency, reliability, CAP, CDN, load balancing, consistent hashing, caching, API gateway, message queues): https://www.geeksforgeeks.org/system-design/complete-roadmap-to-learn-system-design/
- ⚠️ **Martin Kleppmann's blog / talks** — the clearest writing on consistency & the limits of CAP.

### 🔨 Hands-on projects
- Take your Phase-1 sharded/replicated setup and **introduce leader-follower replication**; write to leader, read from follower, and *observe replication lag* (a read-your-writes violation in the wild).
- Do a **capacity estimate** on paper for "Design a URL shortener for 100M new links/month": storage, QPS, cache size, bandwidth.

---

## Phase 3 — Distributed systems fundamentals

**Why it matters:** This is where "building real systems" and "senior-level interviews" converge. It's the hardest phase and the one that separates people who memorized patterns from people who understand them.

### What to learn
- **Consensus & leader election:** Raft (start here — designed for understandability), then Paxos.
- **Replication protocols**, quorums, read/write quorums (R + W > N).
- **Failure detection & membership:** heartbeats, gossip protocols.
- **Distributed transactions:** two-phase commit (2PC), sagas.
- **Time & ordering:** logical clocks, vector clocks, why "now" is hard across machines.
- **Coordination services:** ZooKeeper / etcd (distributed locks, config, service discovery).

### Resources
- ✅ **MIT 6.5840 (formerly 6.824) — Distributed Systems** (free graduate course; lecture notes + paper-driven syllabus: MapReduce, GFS, Raft, ZooKeeper, Spanner): https://pdos.csail.mit.edu/6.824/
- ✅ **MIT 6.824 archived syllabus (Spring 2006, OCW)** — adds Paxos, Viewstamped Replication, 2PC, vector timestamps, crash recovery/logging: https://ocw.mit.edu/courses/6-824-distributed-computer-systems-engineering-spring-2006/pages/syllabus/
- ✅ **awesome-system-design-resources — Distributed Systems & Microservices section** (heartbeats, service discovery, consensus, distributed locking, gossip, circuit breaker, distributed tracing): https://github.com/ashishps1/awesome-system-design-resources
- ⚠️ **MIT 6.824 lectures (Robert Morris) on YouTube** — the recorded lectures that pair with the course above; outstanding and free.
- ⚠️ **UCSC CSE138 — Distributed Systems (Lindsey Kuper) on YouTube** — excellent undergraduate-level distributed systems series (logical clocks, consistency, consensus).
- ⚠️ **The Raft paper + raft.github.io visualization** — see leader election animate step by step.

### 🔨 Hands-on projects (the crown jewel of this phase)
- ✅ **MIT 6.5840 Go labs** — build real distributed systems verified against a test harness, in order:
  1. **MapReduce**  2. **Key/Value server**  3. **Raft** (leader election + log replication)  4. **Raft-backed KV store**  5. **Sharded KV store.**
  Labs available from the course page above. Doing even Labs 1–3 will teach you more than any number of articles.

---

## Phase 4 — Key papers (read the primary sources)

**Why it matters:** These papers *invented* the ideas the whole industry now takes for granted. Reading them (even partially) turns buzzwords into understanding, and quoting them well is a strong interview signal. Read them *alongside* Phase 3 — the MIT course sequences them for you.

### The canonical reading list
- ✅ **Amazon Dynamo (SOSP 2007)** — the definitive **AP / eventual-consistency** case study. Read this to understand consistent hashing, vector clocks, sloppy quorums + hinted handoff, anti-entropy with Merkle trees, and gossip membership — each mapped to the exact problem it solves: https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf
- ✅ **Google Spanner (OSDI 2012)** — the complementary **strong-consistency** case study: globally-distributed, externally-consistent (= linearizable) transactions: https://research.google.com/archive/spanner-osdi2012.pdf
- ✅ **Classic big-data papers, curated** (GFS 2003, MapReduce 2004, Bigtable 2006, and more): https://diogoalexandrefranco.github.io/classic-big-data-papers/
- ✅ **awesome-system-design-resources — "Must-Read Distributed Systems Papers"** (Paxos, MapReduce, GFS, Dynamo, Kafka, Spanner, Bigtable, ZooKeeper, LSM-Tree, Chubby): https://github.com/ashishps1/awesome-system-design-resources

**Suggested reading order for a beginner:** GFS → MapReduce → Bigtable → Dynamo → Raft → Spanner. (Storage → computation → structured storage → availability trade-offs → consensus → global consistency.)

### 🔨 Hands-on
- After reading Dynamo, **implement a toy consistent-hashing ring** (~100 lines) and show how adding a node remaps only a fraction of keys.

---

## Phase 5 — Interview framework & practice

**Why it matters:** Interviews test a *method* as much as knowledge. A repeatable framework keeps you from freezing on an open-ended prompt, and practicing the canonical questions covers ~80% of what's actually asked.

### The framework (from system-design-primer's 4 steps)
1. **Outline use cases, constraints & assumptions** — clarify scope; do a capacity estimate.
2. **Create a high-level design** — boxes and arrows; the main data flow.
3. **Design core components** — go deep on the 1–2 pieces that matter (data model, APIs, algorithms).
4. **Scale the design** — find bottlenecks; add caching, load balancing, replication, sharding; discuss trade-offs.

### Must-practice questions (do each end-to-end, out loud, on a whiteboard)
- **URL shortener (TinyURL/Bit.ly)** — hashing, key generation, read-heavy caching. *(Best starting problem.)*
- **Rate limiter** — token bucket, sliding window, where to enforce.
- **News feed (Twitter/Facebook)** — fan-out on write vs read.
- **Chat app (WhatsApp/Messenger)** — connections, delivery, presence.
- **Web crawler**, **Pastebin**, **typeahead/autocomplete**, **notification system**, **YouTube/Netflix (video)**, **Uber/nearby**.

### Resources
- ✅ **system-design-primer — interview questions with solutions** (discussions, code, diagrams for Pastebin/Bit.ly, Twitter timeline, web crawler, scaling on AWS): https://github.com/donnemartin/system-design-primer
- ✅ **awesome-system-design-resources — interview questions (Easy/Medium/Hard):** https://github.com/ashishps1/awesome-system-design-resources
- ✅ **Hello Interview — free problem breakdowns** (e.g. the Bitly/URL-shortener walkthrough is fully free): https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly
- ✅ **Hello Interview — "How I'd prepare for system design interviews":** https://www.hellointerview.com/blog/how-id-prepare
- ✅ **interviewing.io — System Design Interview guide:** https://interviewing.io/guides/system-design-interview

### 🔨 Hands-on
- **Mock yourself:** pick a problem, set a 45-min timer, and talk through all 4 steps to a webcam or a friend. Review where you got stuck. Repeat weekly.

---

## Phase 6 — Advanced topics (for real systems & senior signal)

**Why it matters:** These are what you'll actually use on the job past the junior level, and what staff-level interviews probe. Treat this phase as ongoing rather than a checklist.

### What to learn
- **Microservices** — decomposition, service boundaries, inter-service communication, the costs vs a monolith.
- **Event-driven architecture** — event sourcing, CQRS, change data capture (CDC), stream processing (Kafka).
- **Observability** — the three pillars: **logs, metrics, traces**; SLIs/SLOs/error budgets; distributed tracing.
- **Resilience patterns** — circuit breakers, bulkheads, retries with backoff + jitter, idempotency keys.
- **Deployment & scale** — containers, orchestration (Kubernetes basics), blue-green/canary releases.

### Resources
- ⚠️ **Building Microservices** (Sam Newman) — a free university-hosted PDF is linked from the awesome-system-design repo below (gray-area copy; the official book is paid).
- ⚠️ **Monolith to Microservices** (Newman) & **Distributed Systems, 3rd ed.** (van Steen & Tanenbaum, genuinely free at distributed-systems.net) — both linked from madd86/awesome-system-design.
- ⚠️ **Microservices.io** (Chris Richardson) — free, authoritative pattern catalog for microservices & sagas.
- ⚠️ Vendor docs are excellent free deep-dives: **Kafka docs** (event streaming), **OpenTelemetry docs** (observability), **Prometheus/Grafana docs** (metrics).

### 🔨 Hands-on
- Split one Phase-1 monolith endpoint into **two services communicating over a queue**; add a **circuit breaker** and **structured logging with a trace-id** propagated across both.
- Instrument a service with **OpenTelemetry** and view a trace in **Jaeger** (all free/local).

---

## Ongoing learning — repos, channels, books, newsletters

### 📚 Free GitHub repos (bookmark all)
- ✅ **donnemartin/system-design-primer** — https://github.com/donnemartin/system-design-primer
- ✅ **ashishps1/awesome-system-design-resources** — https://github.com/ashishps1/awesome-system-design-resources
- ✅ **madd86/awesome-system-design** (curated free books + video channels; flags paid items honestly) — https://github.com/madd86/awesome-system-design
- ⚠️ **karanpratapsingh/system-design** — a free, well-organized course-style repo: https://github.com/karanpratapsingh/system-design
- ⚠️ **arkapg211002/System-Design-Preparation** — interview-focused compilation: https://github.com/arkapg211002/System-Design-Preparation

### ▶️ YouTube channels
- ⚠️ **Gaurav Sen** — best beginner-friendly visual intros.
- ⚠️ **Tech Dummies (Narendra L)** — full worked interview problems.
- ⚠️ **Hussein Nasser** — backend/database/networking depth.
- ⚠️ **Arpit Bhayani** — distributed systems & internals deep-dives.
- ⚠️ **MIT 6.824 (Robert Morris)** — graduate distributed systems lectures.
- ⚠️ **UCSC CSE138 (Lindsey Kuper)** — undergraduate distributed systems.
- ✅ **CMU Database Group** (for the DB course) — https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5

### 📖 Books
- ⚠️ **Designing Data-Intensive Applications** (Martin Kleppmann) — *the* modern flagship for this whole subject. **Paid**, no free/legal full copy — flagged here because it's the single best book if you ever buy one. Kleppmann's free talks/blog cover many of the ideas.
- ⚠️ **Distributed Systems, 3rd ed.** (van Steen & Tanenbaum) — genuinely free PDF at distributed-systems.net (intermediate level).
- ✅ **OSTEP** (free) — https://pages.cs.wisc.edu/~remzi/OSTEP/

### 📰 Newsletters
> Note: no specific newsletter passed this research's verification bar, so treat these as *commonly-recommended, unverified* — subscribe at your own judgment.
- ⚠️ **ByteByteGo Newsletter** (Alex Xu) — free tier with clear diagrams.
- ⚠️ **Quastor** — free summaries of engineering blogs & papers.
- ⚠️ **The engineering blogs themselves** — Netflix, Uber, Discord, Cloudflare, Meta, Stripe: the best free source of *real* system design, period.

---

## One-page checklist

- [ ] **Phase 0:** OSTEP (skim) · CMU 15-445 (first 6 lectures) · build a tiny HTTP server + indexed SQL query
- [ ] **Phase 1:** Read primer building blocks · NGINX load balancing + Redis cache + a queue, all running locally
- [ ] **Phase 2:** CAP + consistency models · do 2 back-of-envelope estimates · observe replication lag
- [ ] **Phase 3:** MIT 6.5840 Labs 1–3 (MapReduce → Raft) · read the Raft paper
- [ ] **Phase 4:** Read GFS → MapReduce → Dynamo → Spanner · implement a consistent-hashing ring
- [ ] **Phase 5:** Practice URL shortener, rate limiter, news feed, chat — each in 45 min using the 4-step method
- [ ] **Phase 6:** Split a service over a queue · add circuit breaker + tracing · read microservices patterns

---

## Honest caveats (from the research)

- **Course versions drift.** MIT's live course is now **6.5840** (hosted at the old `/6.824/` path); the Paxos/Harp/Frangipani syllabus is the *archived Spring 2006* OCW version. The CMU YouTube playlist verified is **Fall 2025** — a Fall 2026 iteration now exists, so grab the latest playlist from the CMU Database Group channel if that link ages.
- **Two Google papers = case studies, not products.** Dynamo (2007) and Spanner (2012) describe the *research systems*; today's DynamoDB and Cloud Spanner have added features (e.g. optional strongly-consistent reads). Read them for the ideas.
- **A few "free" books are gray-area.** The *Building Microservices* PDF linked from awesome-system-design is a university-hosted copy, not an official free release. *Designing Data-Intensive Applications* is paid — only flagged, not provided.
- **Newsletters & several YouTube channels are unverified** (marked ⚠️). They're widely recommended and reputable, but weren't fact-checked in this research — glance at them before committing time.
- **Advanced-topic deep-dives** (observability, event-driven, microservices) are covered as section headings in the repos above; the dedicated resources listed for Phase 6 are reputable but not individually verified.

---

*Compiled from a fact-checked deep-research pass (2026-08-19). Verified links (✅) were confirmed live; ⚠️ links are well-known recommendations to sanity-check yourself.*
