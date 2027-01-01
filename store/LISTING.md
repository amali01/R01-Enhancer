# Chrome Web Store listing

https://chromewebstore.google.com/detail/kbdeeenjhifbekjndmdldgilnbjombmk

Copy each text into the field of the same name in the developer dashboard. `store/build.sh` makes the package to upload.

## Store listing

**Description**

```
Unofficial helper buttons for students using learn.reboot01.com.

After you install it, five round buttons appear on the left of the site:

✅ Accept All Audits: ticks "Yes" on every question of the open audit and submits it. Use it only after you have reviewed the project.
🔍 Audit Page Opener: opens the audit page of the current project.
🔧 Audit Link Fixer: repairs a project's broken audit link.
🖼️ Image Fixer: finds the working address of broken images.
🚪 Open All Projects: shows locked projects as available on your screen until you refresh. It does not change anything in your account.

Nothing on the page changes until you press a button. The extension only runs on learn.reboot01.com and collects no data.

A star button and an occasional link let you support the project on GitHub. They disappear once you use them.

This is an independent, open-source project. It is not made, endorsed or supported by Reboot01.
Source code: https://github.com/amali01/R01-Enhancer
```

**Category:** Education
**Language:** English
**Store icon:** `icons/enhancer-128.png`
**Screenshots:** `store/screenshot-1.png`, `store/screenshot-2.png`
**Small promo tile:** `store/promo-440x280.png`
**Homepage URL:** https://github.com/amali01/R01-Enhancer

## Privacy

**Single purpose**

```
Adds helper buttons to learn.reboot01.com that make auditing and viewing projects on that site easier.
```

**storage justification**

```
Remembers, in the user's browser only, that the user has already used the "Support us with a star" link, so it is not shown again.
```

**Host permission justification**

```
The extension works only on learn.reboot01.com. It needs access to that site to add its buttons there, and to fill in audits, open audit pages, and repair links and images when the user presses one of them.
```

**Remote code:** No, I am not using remote code.
**Data usage:** tick none of the data types, then tick all the certification statements after reading them.
**Privacy policy URL:** https://github.com/amali01/R01-Enhancer/blob/main/PRIVACY.md

## Distribution

Free of charge, visibility **Unlisted**, all regions.

## Test instructions

```
learn.reboot01.com is a school platform, and its pages need a student account, which we cannot share. No account is needed to see the buttons: open https://learn.reboot01.com/ and they appear at the bottom left. The toolbar popup explains each one.

Without an account, the buttons show a short message or icon saying there is nothing to act on. With one:
- "Accept All" ticks the Yes answers of the open audit form and presses the site's own Submit button.
- "Open All" changes only what is shown in the open page, until it is refreshed. It does not give access to anything on the server.
- The other three look up audit pages and images on learn.reboot01.com.

The source code is not minified.
```
