---
title: "IntenZone End User License Agreement (EULA)"
shortTitle: "End User License Agreement"
description: "The licence terms for installing and using IntenZone, including the system-level changes it makes."
product: "IntenZone"
version: "1.4"
effective: "2026-12-29"
order: 1
---
PLEASE READ THIS AGREEMENT CAREFULLY BEFORE USING INTENZONE.

By accepting these documents, you agree to be bound by this Agreement. If you do not agree, do not accept and do not use this software.

## 1. Grant of license

Bubble Of Thoughts ("Licensor") grants you a limited, non-exclusive, non-transferable, revocable licence to install and use Intenzone ("Software") for your own personal, non-commercial use, on devices you own or control.

## 2. Restrictions

You may not:

a) copy, modify, merge, distribute or sublicense the Software;

b) reverse engineer, decompile, disassemble or attempt to derive the source code of the Software;

c) use the Software for any commercial purpose or public display;

d) remove or alter any proprietary notices, labels or marks;

e) transfer, sell, rent, lease or lend the Software to any third party;

f) use the Software to build a similar or competing product or service.

## 3. Intellectual property

Intenzone, including its source code, design, algorithms, gamification system, focus-coin mechanism, user interface, graphics and underlying concepts, remains the exclusive intellectual property of Bubble Of Thoughts.

Nothing in this Agreement transfers any intellectual property rights to you. You acquire only the limited right to use the Software as stated here.

## 4. System-level behaviour — please read

This section describes what the Software does on the device it runs on. These behaviours are central to how IntenZone works, and you should know about them before you install it.

a) Administrator privileges. Normal blocking runs with the interactive user's rights and does not request elevation. It needs no administrator rights for the local filtering proxy, per-user system proxy changes, auto-start, recovery or per-user updates. One-time cleanup of DNS or certificate state left by an older version may require administrator rights as a separate explicit migration step.

b) System proxy changes. While blocking is active, the Software runs a local HTTP/HTTPS filtering proxy bound to loopback (127.0.0.1) and temporarily sets your Windows per-user system proxy to that local address. This affects applications that use the Windows system proxy, including major web browsers. It does not change your adapter DNS settings and does not ask you to turn off browser Secure DNS. The Software keeps running when its window is hidden in the system tray, including when it was started at sign-in. If you already have an active system proxy or automatic configuration (PAC), the Software asks your permission first, saves your original settings, and restores them exactly when it closes. If you decline, your settings are left untouched and website blocking is unavailable.

c) No TLS interception. The Software does not install a local certificate and does not decrypt HTTPS traffic. The local proxy reads only the destination hostname to apply your block list; allowed connections stay encrypted. If an older version installed an "IntenzoneCA" certificate, this version removes only that certificate during upgrade.

d) Background running and recovery. Closing the main window with the X button hides the Software to the Windows notification area (system tray); it does not quit the Software. To stop it, use "Quit IntenZone" from the tray menu. If the Software closes unexpectedly — for example, after a crash or power loss — a small built-in recovery helper restores your original proxy settings when it next runs. On a normal quit, your original proxy settings are restored before the local proxy stops. Settings changed by you or a VPN while the Software runs are not overwritten.

e) Auto-start at sign-in. The Software can optionally start automatically when you sign in to Windows. This is off by default and is turned on only through the "Start IntenZone at sign-in" toggle in the app. Turning the toggle off removes the auto-start entry.

f) Updates. The Software periodically checks whether a newer version is available. The check sends only the app's current version; it does not send your name, activity history, zones, intentions or other personal data. If you choose to update, the update is downloaded from the official release host and verified before it is installed. As with any internet request, the update service, its cloud hosting provider and the release host receive standard connection information such as your IP address. No update is installed without your action. See the Privacy Notice for details.

g) Uninstalling. Removing the Software does not automatically remove any auto-start or temporary proxy-recovery entry. The Privacy Notice explains how to remove them and any legacy IntenzoneCA certificate from an older version.

## 5. Privacy

IntenZone runs on your local machine and does not collect or sell your personal data. By default it sends minimal anonymous usage statistics described in the Privacy Notice: a random installation ID, app version, install and daily-active events, focus session start/end with duration and end reason, and explicit system-tray quit count. No names, intentions, zones, blocked or allowed domains, browsing history, window titles or hardware identifiers are included. You can switch this off during onboarding or at any time in Profile → Privacy. The only other internet connections are the update check and optional update download described in section 4(f) and the Privacy Notice; the update check sends only the current app version. See the Privacy Notice for the full description.

All data — focus sessions, focus-coin balance (shown as credits in the app), zones, blocked domains, onboarding preferences and activity history — is stored locally at:

```text
C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone_proxy\\
```

You may delete that folder at any time to remove all application data. If you enabled auto-start, also turn it off in the app, and remove any legacy "IntenzoneCA" certificate if an older version installed one.

The Software will not introduce a new category of off-device data transmission without updating this Agreement and the Privacy Notice and asking for your acceptance where required.

## 6. Disclaimer of warranties

THE SOFTWARE IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NON-INFRINGEMENT.

THE LICENSOR DOES NOT WARRANT THAT THE SOFTWARE WILL BE ERROR-FREE OR UNINTERRUPTED, OR THAT ITS BLOCKING WILL BE COMPLETE. NO FOCUS TOOL CAN PREVENT EVERY DISTRACTION.

## 7. Limitation of liability

IN NO EVENT SHALL BUBBLE OF THOUGHTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY OR CONSEQUENTIAL DAMAGES ARISING OUT OF OR IN CONNECTION WITH THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

THE LICENSOR'S TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE SOFTWARE.

## 8. Termination

This licence is effective until terminated. It terminates automatically if you fail to comply with any term of this Agreement. On termination you must destroy all copies of the Software in your possession, and you should remove any auto-start or temporary proxy-recovery entry described in section 4 and any legacy local certificate from an older version.

## 9. Governing law

This Agreement is governed by and construed in accordance with the laws of India. Disputes arising under it are subject to the exclusive jurisdiction of the courts of Madhya Pradesh, India.

## 10. Entire agreement

This Agreement, together with the Terms and Conditions and the Privacy Notice, is the entire agreement between you and Bubble Of Thoughts concerning Intenzone and supersedes all prior agreements.

## Version history

- **v1.0** · 2026-11-09 — First published version.
- **v1.1** · 2026-12-25 — Clarified background running, optional auto-start, update checks and network-settings recovery.
- **v1.2** · 2026-12-28 — Disclosed minimal anonymous usage statistics, default on and switchable off during onboarding or in Profile → Privacy.
- **v1.3** · 2026-12-29 — Replaced DNS/certificate changes with a loopback filtering proxy using the Windows per-user system proxy, including permission and exact restore for existing proxies.
- **v1.4** · 2026-12-29 — Removed the published update endpoint and hosting/release host identifiers; described the installed update helper accurately.
