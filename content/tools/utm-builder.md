---
intro: Add UTM parameters to any link so Google Analytics 4 shows exactly which ad, post, email or message sent each visitor. Pick a preset for Meta ads, Google Ads, Instagram, email, WhatsApp or your Google Business Profile, then copy the tagged URL.
---

## What is a UTM builder?

A UTM builder adds small tags to the end of a link, such as `?utm_source=facebook&utm_medium=paid_social&utm_campaign=spring_sale`. When someone clicks the link, Google Analytics reads those tags and records where the visit came from. Without them, a click from an Instagram bio, a WhatsApp broadcast or a newsletter often shows up as "direct" or "referral", and you can't tell which one worked.

## How to use the UTM builder

1. **Pick a preset** if one fits. It fills in the usual source and medium.
2. **Enter the page URL** people should land on.
3. **Fill in source, medium and campaign.** These three are the ones GA4 needs.
4. **Add content and term** if you want to tell ads or keywords apart.
5. **Copy the tagged URL** and use it in your ad, post, email or message. Test it once to make sure the page loads.

## The UTM parameters

| Parameter | What it records | Examples |
|---|---|---|
| utm_source | Where the visitor came from | facebook, instagram, google, newsletter |
| utm_medium | The type of channel | paid_social, cpc, email, social |
| utm_campaign | Which campaign | spring_sale, clinic_offer |
| utm_content | Which ad, link or version | video_a, carousel_b, header_link |
| utm_term | The keyword or audience | teeth_whitening, lookalike_1 |

## UTM tags for Meta ads

Meta lets you add tags in the ad's **URL parameters** field, and it can fill some values in for you. The Meta ads preset uses `{{campaign.name}}` and `{{ad.name}}`, which Meta replaces with your real campaign and ad names when the ad runs. Paste only the part after the `?` into the URL parameters field, or paste the full URL as the website URL.

## UTM tags for Google Ads

Google Ads has **auto-tagging**, which sends click details to GA4 through its own parameter (gclid). If your Google Ads account is linked to GA4 with auto-tagging on, you usually don't need UTMs on Google Ads links. Use them when the account isn't linked, or when you send Google Ads traffic to a tool that only reads UTMs.

## Rules that keep reports clean

- **Be consistent.** "Facebook", "facebook" and "fb" show up as three different sources. The lowercase option in the builder helps.
- **No spaces.** Use underscores or hyphens. The builder can do this for you.
- **Never tag internal links.** A UTM on a link from one page of your site to another starts a new session and wipes out the real source.
- **Use a naming list.** Write down the sources, mediums and campaign names you use, and stick to them.

From my own work: tracking is the first thing I check in a new account, because every decision after it depends on knowing which campaign brought which enquiry. More on that in [what a Google Ads consultation should cover](/blog/google-ads-consultation).

![How a tagged URL is built: your page, then source, medium, campaign and content, joined after a question mark.](tool-utm-anatomy)

## UTM examples for every channel

| Where the link goes | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| Meta ad | facebook | paid_social | {{campaign.name}} | {{ad.name}} |
| Instagram bio | instagram | social | bio_link | |
| Instagram story link | instagram | social | spring_sale | story_day1 |
| Newsletter | newsletter | email | november_offers | header_button |
| WhatsApp broadcast | whatsapp | messaging | weekend_offer | |
| Google Business Profile website button | google | organic | gbp_listing | website_button |
| QR code on a flyer | flyer | offline | city_fair | qr_front |
| Partner or influencer | partner_name | referral | spring_collab | |

A full example: `https://www.example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=november_offers&utm_content=header_button`

## A naming system you can keep to

UTMs only work if everyone tags links the same way. Write down a short rulebook and keep it next to your marketing calendar:

- **Lowercase everything.** GA4 treats "Facebook" and "facebook" as two sources.
- **Use underscores between words.** No spaces.
- **Fix the source list:** facebook, instagram, google, newsletter, whatsapp, and a few more. Don't invent new ones for each campaign.
- **Fix the medium list:** paid_social, social, cpc, email, messaging, referral, offline, organic.
- **Name campaigns by offer and date,** for example `spring_sale_2026`, so they sort sensibly.
- **Use content for the variation:** which ad, which button, which version of a QR code.

## UTMs for WhatsApp, QR codes and your Google Business Profile

These three are where most small businesses lose track of where visitors came from:

- **WhatsApp:** links shared in WhatsApp chats or broadcasts usually show up as direct traffic in GA4. Tag them with `utm_source=whatsapp&utm_medium=messaging`.
- **QR codes:** a scan from a printed QR code has no referrer, so it also looks like direct traffic. Tag the URL before you make the QR code, and use a different `utm_content` for each print placement.
- **Google Business Profile:** the website link on your profile appears as Google organic traffic, mixed in with ordinary search clicks. Tagging it with `utm_campaign=gbp_listing` separates the visitors who came from your Maps listing.

## How to check your UTMs are working

1. Open your tagged link in a private or incognito window.
2. In GA4, go to **Reports**, then **Realtime**.
3. Look at the "Session source / medium" or "First user source / medium" card. Your source and medium should appear within a minute or two.
4. A day later, check **Reports**, **Acquisition**, **Traffic acquisition**, with the dimension set to "Session campaign".

## Why UTMs sometimes go missing

- **Redirects that drop the query string.** If your link goes through a redirect, some redirects strip everything after the `?`. Test the final page's address after clicking.
- **Link shorteners** generally keep UTMs, but check the destination they point to.
- **Internal links with UTMs** restart the session with the wrong source. Only tag links from outside your site.
- **Google Ads with auto-tagging on:** if both auto-tagging and manual UTMs are present, GA4 normally uses the auto-tagging data. That's expected.

## How I use UTMs in client accounts

The first thing I set up for a new client is tracking, because every later decision depends on knowing which campaign brought each enquiry. For local businesses that usually means tagging the Google Business Profile link, every WhatsApp and Instagram link, and every printed QR code, then checking GA4 weekly. The [WhatsApp link generator](/free-digital-marketing-tools/whatsapp-link-generator) and this builder are the two tools I use most for that.

## Frequently asked questions

### What is a UTM link?

A normal URL with tracking tags added after a question mark. The tags tell Google Analytics the source, medium and campaign of each visit.

### Which UTM parameters are required?

utm_source, utm_medium and utm_campaign. Content and term are optional, for telling ads or keywords apart.

### Where do I see UTM data in GA4?

In Reports, open Acquisition, then Traffic acquisition, and change the dimension to Session source / medium or Session campaign.

### Do UTM parameters affect SEO?

No. They're read by analytics tools, not used by Google to rank pages. Only use them on links that point to your site from elsewhere, not on internal links.

### What is utm_id?

An optional parameter for a campaign ID. GA4 can use it to join your link data with imported cost data. Most small businesses don't need it.

### Are UTM parameters case sensitive?

Yes. "Facebook" and "facebook" appear as separate sources in GA4. Keep everything lowercase.

### Do UTM links work with Shopify and WordPress?

Yes. UTMs are read by Google Analytics, not by your website platform, so they work on any site with GA4 installed. Shopify's own reports can also show UTM sources.

### Can I use UTMs on Instagram links?

Yes, on any link you can paste: your bio link, story links and links in ads. Instagram captions don't make links clickable, so UTMs only help where a link can be tapped.
