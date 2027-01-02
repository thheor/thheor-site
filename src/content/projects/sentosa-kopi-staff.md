---
title: POS and Cafe Management Sentosa Kopi
description: Web application for managing orders, menu, and staff with AI recommendation integration.
---

# POS and Cafe Management Sentosa Kopi

**Role**: Fullstack Developer \
**Tech Stack**: Turborepo, React, Express, PostgreSQL, BetterAuth \
**Website**: <a href="https://sentosa-kopi-phi.vercel.app/login" style="font-style: italic" target="_blank">Sentosa Kopi Website</a>

## Overview

Sentosa Kopi cafe needed a streamlined way to serve customers, keep sales records connected, and evaluate experimental menu items. Previously, the cafe relied on _Griya POS_ for recording sales, while reports had to be exported and shared manually. I built a connected digital ordering and management system that links customer QR orders, manager payment verification, and owner reporting with AI assisted insights for testing new menu items.

## What I Did

While my focus was on the backend, I also contributing to the frontend. My key contributions include:

- Designed the database schema using [dbdiagram.io](https://dbdiagram.io/) and implemented it with **Drizzle Orm**.
- Built RESTful API with **Express** covering menu, orders, staff, and account management.
- Developed the ordering workflow and implemented idempotency keys for payments to prevent duplicate transactions.
- Integrated **Redis** for data caching and rate limitting on AI features.
- Built the web interface with **React** and handled API data fetching using **Axios**.

## Approach

I structured the experience around the three core roles in the cafe:

- Customer: Created a digital menu accessible via QR code so customers can browse and place orders directly without manual input bottlenecks.
- Staff: Built a straightforward workflow for staff to verify incoming QRIS payments and confirm orders, keeping sales records synced in real time.
- Owner: Designed a centralized dashboard for managing tables, staff, displaying sales summaries, and AI generated insights, giving the owner a clear basis for evaluating how experimental menus perform.

## Outcome

- Replaced disconnected _Griya POS_ report exports with a unified flow from customer order to owner reporting.
- Simplified order intake and QRIS payment checks between customers and cafe staff.
- Equipped the owner with accessible sales summaries and AI assisted evaluations to decide which experimental menu items to keep, refine, or drop.
