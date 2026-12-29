---
title: "IntenZone Privacy Notice"
shortTitle: "Privacy Notice"
description: "What IntenZone stores on your device, what anonymous usage statistics it sends, and when it connects to the internet."
product: "IntenZone"
version: "1.5"
effective: "2026-12-29"
order: 3
---
## Short version

IntenZone runs on your own device. It has no accounts, no advertising and no third-party analytics, and your personal data and activity history are never sent to us. By default it sends minimal anonymous usage statistics tied only to a random installation ID: install count, active days, focus session starts/ends (duration and end reason), and explicit system-tray quits. You can switch this off during onboarding or anytime in Profile → Privacy. Its only other internet connection is to check for updates and, if you choose, to download one. See section 3.

## 1. What is stored, and where

All of the following are stored on your own machine, in a single folder:

```text
C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone_proxy\\
```

- your name, if you choose to enter one, and the date you first ran the app;
- your onboarding preferences: the audience and starter zones you chose, and any local profile details you provide;
- the zones you created, and the domains and applications in them;
- your focus and leisure session history, with timestamps and durations;
- your focus-coin balance (shown as credits in the app) and the transaction history behind it;
- the intentions you typed;
- any cover images you chose for your zones;
- an activity log: the domain of the page in the foreground window, or the name of the foreground application, together with how long it held the foreground. This is recorded whether or not a session is running, and whether the window is visible or hidden in the system tray — see section 2;
- the version of each legal document you accepted, and when you accepted it;
- a random installation ID and a small local queue of unsent anonymous usage events (see section 3);
- app files needed for local blocking, including a temporary backup of your original proxy settings while blocking is active, logs, and update files.

If you turn on "Start IntenZone at sign-in", Windows remembers that choice so IntenZone can start when you sign in. Turning the toggle off removes it. If IntenZone closes unexpectedly, a small built-in recovery helper restores your original proxy settings when it next runs.

None of your personal user data (name, intentions, zones, activity history, covers or settings) leaves your device. There is no sync, no cloud backup and no account system. Only the anonymous usage events described in section 3 leave your device.

## 2. What is not collected

- no personal data in telemetry: no names, email addresses, account names, intentions, zone names, blocked or allowed domains, browsing history, window titles, file paths, hardware IDs, MAC addresses, OS usernames or precise location;
- no crash reports sent off-device;
- no advertising identifiers;
- no keystrokes, screen contents or file contents;
- no full browsing history. The activity log in section 1 records only the domain of the foreground page — never the full URL, the page path, the page content, or the search terms — and only while that page holds the foreground. Nothing is recorded while the machine is idle, locked or asleep, and nothing is recorded about background tabs or background network traffic.

What changed in version 1.1: earlier versions recorded foreground domains only while a session was running. The activity log now also records time outside sessions, so that the Analysis screen can answer "where did my day actually go" for the whole day rather than only for the parts you had started a session for. The scope of what is captured is unchanged — a domain and a duration — but when it is captured is broader. You can review and clear this history at any time from the Analysis screen.

What changed in version 1.2: clarified that recording continues while the window is hidden in the system tray and when the app was auto-started at sign-in; added onboarding preferences and app files to section 1; and described update checks in section 3.

What changed in version 1.3: added optional anonymous usage statistics (default on, switchable off during onboarding and in Profile → Privacy). No personal data, intentions, zones, domains or browsing history are included.

What changed in version 1.4: replaced the local DNS/certificate redirect setup with a loopback filtering proxy that uses the Windows per-user system proxy, asks permission before replacing an existing proxy, and restores it on close.

What changed in version 1.5: removed specific service URLs and hosting identifiers from the public notice and described the update and telemetry recipients by category. The data flows and the limited data sent are unchanged.

## 3. When IntenZone connects to the internet

IntenZone does not send your personal data, activity history, zones, intentions or focus history to us. It has no advertising and no third-party analytics.

**Local proxy.** While blocking is active, IntenZone runs a local HTTP/HTTPS filtering proxy bound only to 127.0.0.1 and temporarily points your Windows per-user system proxy at it. The proxy checks only the destination hostname against your block list and either rejects the connection or passes allowed traffic through unchanged. It does not decrypt TLS, inspect page content, or keep a browsing log. It does not change your adapter DNS settings and does not ask you to turn off browser Secure DNS. If you already have a system proxy or automatic configuration (PAC), IntenZone asks your permission first, saves your settings, and restores them exactly when it closes. If you decline, your settings are left untouched and website blocking is unavailable.

**Update checks.** IntenZone periodically checks whether a newer version is available. That check sends only the app's current version to the update service. If you choose to update, the update is downloaded from the official release host and verified before it is installed. No update is installed without your action.

**Anonymous usage statistics.** After onboarding, unless you switch off "Anonymous usage statistics" during onboarding or later in Profile → Privacy, IntenZone sends small batched HTTPS requests to its telemetry service, operated through a third-party cloud hosting provider. The only data sent is a random installation ID generated on your device, the app version, the event type and timing (install once, daily active at most once per local day, focus session start/end with focused duration and end reason, and explicit system-tray Quit), and the local calendar date for daily active. No names, intentions, zone names, domains, window titles, file paths, hardware identifiers or IP addresses are included in these events or stored in the telemetry database. The service disables access logging; the cloud hosting provider receives standard connection information such as your IP address to deliver the request, as with any internet request. Turning the toggle off stops telemetry and clears unsent queued events; you can turn it on again later.

As with any internet request, the update service, its cloud hosting provider, the release host and the telemetry host receive standard connection information such as your IP address. They do not receive your name, activity history, zones, intentions or other personal data. None of this traffic is used for advertising or profiling.

## 4. No certificate interception

This version of IntenZone does not generate or install a root certificate and does not decrypt HTTPS traffic. The local proxy reads only the destination hostname so it can apply your block list; allowed connections stay encrypted end to end.

If an older version installed a local certificate called "IntenzoneCA", this version removes only that certificate during upgrade. You can also check or remove it manually under "Manage computer certificates" → Trusted Root Certification Authorities → Certificates.

## 5. Data you can delete

You can clear the activity log from the Analysis screen, without leaving the app: the button under the activity list deletes the recorded domains and durations for the period currently on screen. It cannot be undone, and no copy is kept. Your focus coins, intentions and session records are not touched by it.

Deleting the AppData folder named in section 1 removes everything IntenZone has stored there, permanently, including the records the Analysis screen keeps. It does not remove any IntenZone auto-start or temporary proxy-recovery entry; remove those separately as described in section 1. There is no copy anywhere else, and therefore no backup. If you want to keep your history, copy the folder before deleting it.

## 6. Children

The Software is not directed at children under 13. It transmits no personal data off-device regardless of the user's age.

## 7. Changes to this notice

This notice is versioned alongside the EULA and Terms. A material change will require your acceptance before you continue using the Software.

## 8. Contact

Bubble Of Thoughts
Email: bubbleofthoughts@proton.me

## Version history

- **v1.0** · 2026-11-09 — First published version.
- **v1.1** · 2026-11-19 — Activity log extended to record foreground domains and applications outside sessions too.
- **v1.2** · 2026-12-25 — Clarified background and sign-in recording, listed onboarding preferences and app files, and described update checks.
- **v1.3** · 2026-12-28 — Added minimal anonymous usage statistics (default on, switchable off in onboarding and Profile → Privacy).
- **v1.4** · 2026-12-29 — Replaced DNS/certificate redirect blocking with a loopback filtering proxy and temporary per-user system proxy settings, with permission and exact restore.
- **v1.5** · 2026-12-29 — Removed specific service URLs and hosting identifiers from the public notice; described recipients by category.
