---
intro: Follow your ad spend through every stage of a lead funnel, from click to lead to qualified lead to paying customer, and see what each stage really costs. Or work backwards from a customer goal to the leads, clicks and budget you need.
---

## What does the lead generation calculator do?

Most lead campaigns are judged on cost per lead, because that's the number Ads Manager shows. But a lead isn't a customer. This calculator follows the money further: cost per lead, cost per qualified lead and cost per customer, so you can see where the funnel loses people and what a customer actually costs.

It has two modes:

- **Check my funnel:** enter what happened last month and see the cost at every stage.
- **Plan a goal:** enter how many customers you want and your conversion rates, and see the leads, clicks and budget you need.

## How to use it

**Check my funnel**

1. Enter ad spend and clicks from Meta Ads Manager or Google Ads.
2. Enter the leads the ads produced.
3. Enter how many of those leads were qualified: the right kind of customer, reachable and interested.
4. Enter how many became paying customers, and what a customer is worth to you.

Use the same date range for every number. If your sales cycle is long, look at a period long enough for leads to have had time to buy.

**Plan a goal**

Enter the customers you want, your lead-to-customer rate, your click-to-lead rate, your cost per click and the share of leads that usually qualify.

## The lead generation formulas

| Metric | Formula |
|---|---|
| Cost per lead (CPL) | Ad spend ÷ leads |
| Cost per qualified lead | Ad spend ÷ qualified leads |
| Click to lead rate | Leads ÷ clicks |
| Lead to customer rate | Customers ÷ leads |
| Cost per customer (CAC) | Ad spend ÷ customers |
| Return on ad spend | (Customers × value per customer) ÷ ad spend |

Planning backwards:

- Leads needed = customers wanted ÷ lead-to-customer rate
- Clicks needed = leads needed ÷ click-to-lead rate
- Budget needed = clicks needed × cost per click

## Why a cheap lead can be an expensive customer

Take two campaigns, as a hypothetical. Campaign A brings 200 leads at 10 each and 10 of them book, so each customer costs 200. Campaign B brings 120 leads at 15 each, but 24 book, so each customer costs 75. Judged on cost per lead, you'd switch off the better campaign.

That's why the calculator puts cost per customer in the big box. It's the number that decides whether the campaign pays.

## Where lead funnels usually leak

- **Click to lead:** a slow page, a long form, or an ad that promised something the page doesn't deliver.
- **Lead to qualified:** the ad is attracting the wrong people, often because the offer is too broad or too cheap to filter anyone out.
- **Qualified to customer:** follow-up. Leads go cold by the hour. In one nightlife venue account, the bigger problem than a high cost per lead was that nobody called the forms back; moving to WhatsApp conversation ads put enquiries where staff already replied.

When it works, it works at scale. For a career institute, video lead ads produced {{eduLeads}} leads at {{eduCpl}} (about {{eduCplUsd}}) each, on broad targeting with strong creative. It's on my [results page](/results).

## Common lead generation mistakes

- **Scaling on cost per lead.** A falling CPL with a rising cost per customer means you're buying worse leads.
- **No definition of "qualified".** Agree with whoever handles the leads what a good one looks like, and count them.
- **No feedback to the ad account.** If Meta or Google never learns which leads bought, it keeps finding more of the wrong ones.
- **Judging too soon.** If customers take weeks to decide, last week's leads haven't had time to buy.

![A lead funnel from 1,600 clicks to 12 customers, with what each stage costs.](tool-leadgen-funnel)

## Lead generation worked example

Here's the example from the calculator, stage by stage. A business spends 2,000 on ads in a month:

| Stage | Number | Rate from the stage before | Cost per item |
|---|---|---|---|
| Clicks | 1,600 | n/a | 1.25 |
| Leads | 120 | 7.5% of clicks | 16.67 |
| Qualified leads | 60 | 50% of leads | 33.33 |
| Customers | 12 | 20% of qualified leads | 166.67 |

Each stage roughly doubles to ten-times the cost of the one before. A 16.67 lead sounds cheap; a 166.67 customer is the real price. If a customer is worth 800 to this business, the campaign returns 4.8× its spend. If a customer is worth 150, the same "cheap" leads are losing money.

## Where to get each number

- **Ad spend and clicks:** Meta Ads Manager ("Amount spent", "Link clicks") or Google Ads ("Cost", "Clicks").
- **Leads:** the ad platform's lead count, but check it against what actually arrived in your inbox, CRM or WhatsApp. Duplicates and test submissions inflate it.
- **Qualified leads:** agree a definition first, such as "right location, right service, reachable, ready within three months". Then count them, in a spreadsheet if you have no CRM.
- **Customers:** the leads that paid. Use the same date range, and allow time for slow decisions.
- **Value per customer:** the average first sale, or better, what a customer typically spends with you in their first year.

## How to work out what a customer is worth

The planner is only useful if you know what you can afford per customer. A simple way:

1. Take your average sale value.
2. Multiply by the number of times a typical customer buys in a year.
3. Multiply by your margin on those sales.

A dental clinic where a new patient spends 300 in their first year at a 60% margin gets 180 of profit per patient. Paying 100 to acquire that patient leaves 80. Paying 250 loses money, however good the cost per lead looks.

## Instant forms or a landing page?

On Meta, lead campaigns can use instant forms that open inside Facebook or Instagram, or send people to your own landing page:

- **Instant forms** are fast to fill, so they bring more leads at a lower cost per lead, but often of lower quality, because tapping submit takes so little effort.
- **Landing pages** ask for more effort, so they bring fewer leads, usually with more intent.
- **A middle ground:** instant forms with a question or two that filters people, such as budget, location or timeline. Meta's "higher intent" form type adds a review step before submitting.

Test both and compare on cost per customer, not cost per lead.

## Send the results back to the ad platform

Ad platforms find more of whatever you tell them is a success. If they only ever hear about leads, they find people who fill in forms. If they hear which leads became customers, they can find people who buy.

- **Meta:** the Conversions API can receive lead stages from your CRM, so Meta learns which leads converted.
- **Google Ads:** offline conversion imports let you upload which clicks became sales.

Even a weekly manual upload changes what the algorithms optimise for.

## How I use this in client accounts

Lead quality complaints usually turn out to be follow-up problems. In one nightlife venue account the cost per lead was high, but the bigger problem was that nobody called the forms back. Moving to WhatsApp conversation ads put enquiries where staff already replied. When the funnel works, it scales: a career institute's video lead ads produced {{eduLeads}} leads at {{eduCpl}} (about {{eduCplUsd}}) each. Both are on my [results page](/results).

## Frequently asked questions

### How do you calculate cost per lead?

Divide ad spend by the number of leads. 2,000 spent for 120 leads is a cost per lead of 16.67.

### What's the difference between CPL and CAC?

Cost per lead (CPL) is what one enquiry costs. Customer acquisition cost (CAC) is what one paying customer costs. CAC is always higher, because not every lead buys.

### How many leads do I need to get one customer?

Divide 1 by your lead-to-customer rate. At 10%, you need about 10 leads per customer; at 5%, about 20.

### How do I lower my cost per customer?

Improve the stage with the biggest drop. Faster follow-up and a clearer qualification step often lower cost per customer more than any change to the ads.

### What is a good cost per lead?

One that leaves you profit after the leads become customers. Divide the most you can pay per customer by the number of leads it takes to win one, and that's your highest affordable cost per lead.

### What is cost per qualified lead?

Ad spend divided by the leads that met your definition of a good lead. It sits between cost per lead and cost per customer, and it's the best early warning that lead quality is slipping.

### How long should I wait to measure lead-to-customer rate?

At least as long as your typical customer takes to decide. For a quick service that's days; for a wedding venue, property or education course it can be months. Measure older leads, not last week's.

### Can I use this calculator for Google Ads and Meta Ads together?

Yes. Run it once per platform to compare them, or add the numbers together to see your whole funnel.
