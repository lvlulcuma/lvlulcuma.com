---
# How this site is secured → lvlulcuma.com/en/colophon/
# Keep every sentence true. The header list is filled in from public/_headers automatically.
updated: 2026-12-21
intro: "A security professional's own site should pass the checks they'd run on a client's. These are the controls in place, and you're welcome to verify them."
key:   # the big fact at the top of the box beside the page
  label: "Third-party scripts"
  value: "0"
---

## Hosting

Static HTML built with Astro and served by Cloudflare. There is no server-side code, database, login or admin panel to attack. Every page works without JavaScript: the few small scripts (the home page's terminal, for one) are this site's own files, only add interactive extras and never send anything anywhere.

## Privacy

No cookies, analytics or third-party requests. Fonts are self-hosted, so your browser never talks to anyone but this domain. Videos come from media.lvlulcuma.com, the site's own storage, and only once you press play.

## Response headers

Every page is sent with these headers. The Content-Security-Policy lets a page run only script files from this domain: no code written into the page itself and nothing from anywhere else. Trusted Types (`require-trusted-types-for`) go one step further: a script can't hand plain text to the browser features that turn it into HTML or code (`innerHTML`, `eval` and the like), which is where DOM-based cross-site scripting happens. The build fails if a page or script breaks any of this.

<!-- response-headers -->

## DNS and email

The zone is signed with DNSSEC. CAA records restrict which certificate authorities may issue certificates for the domain. SPF and DMARC tell mail servers to reject messages that pretend to come from this domain.

## Check it yourself

- [securityheaders.com](https://securityheaders.com/?q=lvlulcuma.com&followRedirects=on)
- [MDN HTTP Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=lvlulcuma.com)
- [internet.nl](https://internet.nl/site/lvlulcuma.com/)
- [DNSViz (DNSSEC)](https://dnsviz.net/d/lvlulcuma.com/dnssec/)
