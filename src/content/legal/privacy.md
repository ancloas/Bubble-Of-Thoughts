---
title: "IntenZone Privacy Notice"
shortTitle: "Privacy Notice"
description: "What IntenZone stores on your device, what anonymous usage statistics it sends, and when it connects to the internet."
product: "IntenZone"
version: "1.3"
effective: "2026-12-28"
order: 3
---
## Short version

IntenZone runs on your own device. It has no accounts, no advertising and no third-party analytics, and your personal data and activity history are never sent to us. By default it sends minimal anonymous usage statistics tied only to a random installation ID: install count, active days, focus session starts/ends (duration and end reason), and explicit system-tray quits. You can switch this off during onboarding or anytime in Profile → Privacy. Its only other internet connection is to check for updates and, if you choose, to download one. See section 3.

## 1. What is stored, and where

All of the following are stored on your own machine, in a single folder:

```text
C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone\\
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
- app files needed for local blocking, logs, and update files.

If you turn on "Start IntenZone at sign-in", Windows remembers that choice so IntenZone can start when you sign in. Turning the toggle off removes it. If IntenZone closes unexpectedly, a small built-in recovery helper restores your original network settings when it next runs.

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

## 3. When IntenZone connects to the internet

IntenZone does not send your personal data, activity history, zones, intentions or focus history to us. It has no advertising and no third-party analytics.

**Update checks.** IntenZone periodically checks whether a newer version is available. That check sends only the app's current version to the update service. If you choose to update, the update is downloaded from the official GitHub release and verified before it is installed. No update is installed without your action.

**Anonymous usage statistics.** After onboarding, unless you switch off "Anonymous usage statistics" during onboarding or later in Profile → Privacy, IntenZone sends small batched HTTPS requests to its telemetry service hosted on Google Cloud. The only data sent is a random installation ID generated on your device, the app version, the event type and timing (install once, daily active at most once per local day, focus session start/end with focused duration and end reason, and explicit system-tray Quit), and the local calendar date for daily active. No names, intentions, zone names, domains, window titles, file paths, hardware identifiers or IP addresses are included in these events or stored in the telemetry database. The service disables access logging; Google Cloud receives standard connection information such as your IP address to deliver the request, as with any internet request. Turning the toggle off stops telemetry and clears unsent queued events; you can turn it on again later.

As with any internet request, the update service, GitHub and the telemetry host receive standard connection information such as your IP address. They do not receive your name, activity history, zones, intentions or other personal data. None of this traffic is used for advertising or profiling.

## 4. The local certificate

To show a clear IntenZone page when a site is blocked — instead of a browser error — IntenZone installs a local certificate called "IntenzoneCA" on your PC. This is a real change to your system's trust settings, and you should know about it:

- it is generated on your PC; its private key never leaves your device;
- it is used only to show IntenZone's block page for the sites you chose to block;
- it does not let us see your browsing, because no browsing traffic is sent to us;
- you can remove it at any time: open "Manage computer certificates" → Trusted Root Certification Authorities → Certificates, and delete "IntenzoneCA".

## 5. Data you can delete

You can clear the activity log from the Analysis screen, without leaving the app: the button under the activity list deletes the recorded domains and durations for the period currently on screen. It cannot be undone, and no copy is kept. Your focus coins, intentions and session records are not touched by it.

Deleting the AppData folder named in section 1 removes everything IntenZone has stored there, permanently, including the records the Analysis screen keeps. It does not remove the IntenzoneCA certificate from the Windows trusted root store or any IntenZone auto-start entry; remove those separately as described in sections 1 and 4. There is no copy anywhere else, and therefore no backup. If you want to keep your history, copy the folder before deleting it.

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
