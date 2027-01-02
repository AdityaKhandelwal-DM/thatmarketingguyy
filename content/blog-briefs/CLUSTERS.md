# Topic groups (clusters)

Every post belongs to one topic group. The code version of this map is
`lib/clusters.ts`; keep both in step (a new post is added to the group in
the same PR that adds the post).

Why: a young site with about 45 posts spread thinly over many industries
doesn't look like the best answer on any one subject. Groups of linked posts
around one hub show Google which pages belong together and which one is the
main page, and pass strength from the posts to the hub and back.

## How a group is linked

- **The hub** answers the broad question and links to every post in the
  group, each with a line saying what that post covers.
- **Every post** links to its hub in the body (first half of the post, with a
  descriptive anchor, not "click here") and to at least two posts in its
  group where they help the reader.
- **The box at the end of each post** ("More on …", built from
  `lib/clusters.ts`) adds the hub, the next five posts in the group's list
  and, for industry guides, the same business on the other platform.
- **/blog** lists posts by group, with the hub at the top of each.

## The three focus groups (new writing goes here until 15 Feb 2027)

### 1. Hiring someone to run your ads

Hubs: `/google-ads-expert` and `/facebook-ads-expert` (the pages that
convert). Both list every hiring post under "Still deciding?".

Live: how-to-hire-a-google-ads-consultant · how-to-hire-a-facebook-ads-expert
· google-ads-expert-vs-agency · facebook-ads-agency-or-freelancer-cost ·
google-ads-consultation · facebook-ads-agency-not-delivering-results ·
google-ads-management · google-ads-audit · hire-facebook-ads-expert-india (to
be folded into how-to-hire-a-facebook-ads-expert).

Gaps, from the queue: ppc-agency (6,600) · facebook-ads-agency-near-me (720) ·
google-ads-agency-dubai (UAE, 520) · facebook-ads-consultant (120) ·
white-label-ppc (720) · facebook-ads-management · google-partner-agency (150).

### 2. What ads cost

Hub: `/blog/google-ads-cost-per-day` (with `/blog/facebook-ads-cost` as the
Meta side). The box under every cost post also links the budget and ROAS
calculators.

Live: google-ads-cost-per-day · facebook-ads-cost · instagram-ads-cost ·
youtube-ads-cost · are-facebook-ads-worth-it-for-small-business.

Gaps: most of the growth here comes from the 2027 refreshes of the two cost
hubs (queued). New cost posts need a Keyword Planner check first and must
pass gate 3 against the live cost posts and facebook-ads-agency-or-freelancer-cost:
google ads cost per lead, facebook ads cost per lead, small-business
advertising budget.

### 3. Ads for local and service businesses

Google hub: `/blog/google-ads-for-local-business` (its "Google Ads for your
type of local business" section links every industry guide).
Meta hub: `/blog/facebook-ads-for-local-business` (PR #55, publishing
4 Jan 2027); until it's live the box skips it.

Google live: google-ads-for-small-business · google-local-services-ads ·
plumbers · contractors · law-firms · medical-practice · therapists ·
restaurants · hotels · real-estate · google-ads-vs-seo.
Meta live: facebook-ads-for-small-business ·
facebook-ads-vs-google-ads-for-local-business · facebook-lead-ads ·
clinic-facebook-ads · chiropractors · lawyers · real-estate · restaurants ·
hotels · events · schools · car-dealerships.

Gaps, from the queue: only the **pair** of a guide that already exists on the
other platform (google-ads-for-chiropractors, facebook-ads-for-plumbers,
facebook-ads-for-contractors). New industries wait until after 15 Feb.

## Supporting groups (linked, but no new posts in cluster mode)

- **Fixing ads that aren't working:** why-are-my-facebook-ads-not-working
  (hub) · meta-ads-not-spending · why-are-my-google-ads-not-working (queued).
- **Online stores, B2B and SaaS:** google-ads-for-ecommerce (hub) ·
  facebook-ads-for-ecommerce · facebook-ads-for-b2b · google-ads-for-saas
  (PR #74) · google-ads-for-b2b (queued).
