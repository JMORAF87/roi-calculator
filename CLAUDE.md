# Claude Code Instructions

## Project Context

This is a Base44-generated ROI calculator project downloaded locally for cleanup, improvement, and deployment to Vercel.

The goal is to convert the project into a clean, functional, maintainable ROI calculator for JM Multiservices LLC.

## Primary Objective

Make the app:

- Run locally
- Build successfully
- Work as a useful ROI calculator
- Be deployable to Vercel
- Avoid unnecessary Base44 runtime dependencies
- Avoid exposing secrets
- Stay simple and maintainable

## Operating Rules

- Inspect before editing.
- Prefer small, safe changes.
- Do not rewrite the app from scratch unless absolutely necessary.
- Do not add paid services.
- Do not add authentication unless required.
- Do not expose API keys.
- Do not delete generated/Base44 files unless they are confirmed unused.
- Always run `npm run build` after code changes.
- Update README when setup or deployment steps change.

## Business Purpose

The app should help prospects understand the potential ROI of AI automation, workflow improvement, lead generation, or operational efficiency services.

The calculator should support lead-generation use cases such as:

- Showing potential monthly savings
- Showing potential revenue increase
- Estimating time saved
- Estimating ROI from automation
- Encouraging the user to book a demo or request an audit

## Preferred UX

- Simple
- Professional
- Business-oriented
- Mobile responsive
- Clear call to action
- No clutter
- No unnecessary animations
- No unnecessary complexity

## Deployment Target

Vercel.

Expected commands:

```bash
npm install
npm run dev
npm run build