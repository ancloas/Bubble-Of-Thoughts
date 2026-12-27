---
title: "IntenZone Privacy Notice"
shortTitle: "Privacy Notice"
description: "What IntenZone stores on your device, what it never collects, and its limited network activity."
product: "IntenZone"
version: "1.2"
effective: "2026-12-25"
order: 3
---
## Short version

Intenzone runs primarily on your device. It has no telemetry, no analytics and no accounts, and your activity is never sent to us. The only outbound network activity is an update check that sends only the app's current version to the update service, followed by an optional download from GitHub if you choose to update. See section 3.

## 1. What is stored, and where

All of the following are stored on your own machine, in a single folder:

```text
C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone\\
```

- your name, if you choose to enter one, and the date you first ran the app;
- your onboarding preferences: audience and subsegment choices, chosen zone templates and starter zones, and any additional local profile attributes you provide in future;
- the zones you created, and the domains and applications in them;
- your focus and leisure session history, with timestamps and durations;
- your credit balance and the transaction history behind it;
- the intentions you typed;
- any cover images you chose for your zones;
- an activity log: the domain of the page in the foreground window, or the name of the foreground application, together with how long it held the foreground. This is recorded whether or not a session is running, and whether the window is visible or hidden in the system tray — see section 2;
- the version of each legal document you accepted, and when you accepted it;
- operational files needed by the app: local DNS backup and certificate files, logs, and temporary/staged update files.

If you enable "Start IntenZone at sign-in", a Windows Task Scheduler entry named "IntenZone" is also created outside the AppData folder. Turning that toggle off removes it; you can also delete it in Task Scheduler. While DNS changes are active, a temporary logon repair task named "IntenZoneDnsRepair" is also created so stale DNS can be restored after a crash or power loss; it is removed on a clean quit or after it runs at sign-in.

None of this user data leaves your device. There is no sync, no cloud backup and no account system. See section 3 for the limited update-check traffic.

## 2. What is not collected

- no analytics or usage statistics;
- no crash reports sent off-device;
- no advertising identifiers;
- no keystrokes, screen contents or file contents;
- no full browsing history. The activity log in section 1 records only the domain of the foreground page — never the full URL, the page path, the page content, or the search terms — and only while that page holds the foreground. Nothing is recorded while the machine is idle, locked or asleep, and nothing is recorded about background tabs or background network traffic.

What changed in version 1.1: earlier versions recorded foreground domains only while a session was running. The activity log now also records time outside sessions, so that the Analysis screen can answer "where did my day actually go" for the whole day rather than only for the parts you had started a session for. The scope of what is captured is unchanged — a domain and a duration — but when it is captured is broader. You can review and clear this history at any time from the Analysis screen.

What changed in version 1.2: clarified that recording continues while the window is hidden in the system tray and when the app was auto-started at sign-in; added onboarding preferences and operational files to section 1; and disclosed update-check and update-download traffic in section 3.

## 3. Network activity

Local services. The Software runs a local server bound to 127.5.5.5, reachable only from your own machine, in order to serve the redirect page for domains you have chosen to block. It also runs a local DNS resolver for the same purpose. Neither is reachable from outside your device.

Update checks. After you accept the legal documents, and periodically while the Software is running (about 8 seconds after launch and every 6 hours), the Software sends an HTTPS POST request to:

```text
https://autoupdate-server-intenzone.onrender.com/check_update
```

The request contains only the app's current version string. The response contains version metadata, a download URL, a SHA-256 hash, an Ed25519 signature and release notes. If you choose to update, the Software downloads the update executable from the official GitHub release host (https://github.com/ancloas/IntenZone-Release) and verifies its signature and hash before installing it in place. As with any HTTPS request, the update service, its hosting provider and GitHub receive your IP address and standard request metadata; the Software sends no name, identifiers, activity history, zones, intentions or other personal data. Update traffic is not telemetry or analytics and is not used to profile you.

## 4. The local root certificate

To redirect a blocked page instead of showing a browser error, the Software installs a private root certificate authority ("IntenzoneCA") into the Windows trusted root store. This is a real change to your system's trust configuration and you should understand it:

- it is generated locally on your machine; the private key never leaves it;
- it is used only to issue local server certificates for 127.5.5.5 and for the domains you choose to block, so that the local redirect page loads without a browser warning;
- it does not enable the Licensor to see anything, because no browsing traffic is sent to the Licensor;
- it can be removed at any time: open "Manage computer certificates" -> Trusted Root Certification Authorities -> Certificates, and delete "IntenzoneCA".

## 5. Data you can delete

You can clear the activity log from the Analysis screen, without leaving the Software: the button under the activity list deletes the recorded domains and durations for the period currently on screen. It cannot be undone, and no copy is kept. Your credits, intentions and session records are not touched by it. You can review and clear this history at any time from the Analysis screen.

Deleting the AppData folder named in section 1 removes everything the Software has stored there, permanently, including the records the Analysis screen keeps. It does not remove the IntenzoneCA certificate from the Windows trusted root store or Task Scheduler entries ("IntenZone", or the temporary "IntenZoneDnsRepair" task if present); remove those separately as described in sections 1 and 4. There is no copy anywhere else, and therefore no backup. If you want to keep your history, copy the folder before deleting it.

## 6. Children

The Software is not directed at children under 13. It stores no user data off-device regardless of the user's age.

## 7. Changes to this notice

This notice is versioned alongside the EULA and Terms. A material change will require your acceptance before you continue using the Software.

## 8. Contact

Bubble Of Thoughts Email: privacy@bubbleofthoughts.com

## Version history

- **v1.0** · 2026-11-09 — First published version.

- **v1.1** · 2026-11-19 — Activity log extended to record foreground domains and applications outside sessions too.

- **v1.2** · 2026-12-25 — Disclose update checks/downloads, background/tray running, optional auto-start task, onboarding preferences, and certificate SAN scope.
