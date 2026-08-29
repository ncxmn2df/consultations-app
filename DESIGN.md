# Meridian — design case study

A high-fidelity iOS prototype for booking and joining doctor consultations. Product: **Meridian**. Visual system from the Figma file `consultations-app` (page `0:1`).

## 1. Problem

Patients can find a doctor in a directory. They still hesitate: *Is this person right for me? Can I get in today? What happens when it’s time to join?* Hospital apps answer with density. Meridian answers with a problem-first path from a need to a live room.

## 2. Users

Primary: **Rakshit Walia**, 34, Dwarka — books his own care, will pay for a thoughtful 15-minute video when a rash will not wait.

Secondary: a returning cardiology patient booking an in-person slot at Venkateshwar.

## 3. Key user needs

- Start from the problem, not a specialty.
- Know who to trust in under ten seconds (specialty, years, slot, fee, languages).
- Book without a call centre.
- Arrive at the consult without hunting for a link.

## 4. Pain points

- Directories that look like insurance portals.
- Search that only works if you already know the answer.
- Success screens that celebrate the company, not the appointment.
- Join buried in email.

## 5. Design principles

1. **Problem first** — “What do you need help with?” is the primary CTA.
2. **One accent** — `#EC3013` for commitment, recommendation, and failure only.
3. **Square** — 0px radius; the device bezel is the only curve.
4. **Glass chrome** — 18px status, 30px tab bar, 34px sheets.
5. **Time is the product** — soonest slot, IST, grouped times.

## 6. Information architecture

```
Tabs: Home · Search · Visits · Records · You
  Home → Need → Two ways → Doctors → Profile → Time → Confirm → Pay → Success
       → Visits → Before you join → Waiting room → Video
```

## 7. User flow

Discover → Evaluate → Book → Confirm → Access.

A seeded video visit with Dr Meera Sharma starts in ~12 minutes so **Join waiting room** is always demonstrable. Home also shows tomorrow’s hospital visit with Dr Arjun Mehta.

## 8. Visual system

| Token | Role |
| --- | --- |
| Canvas `#F3F2F2` | Warm grey + red radial glow |
| Ink `#201E1D` | Type and secondary commit |
| Accent `#EC3013` | Primary action only |
| Deep `#AE1800` | Labels, times, “why” |
| Archivo ExtraBold / Regular / SemiBold | Structure and prose |
| Radius 0 | Everywhere inside the bezel |
| Gutter 22 / 14 | Content / cards |

## 9. Interaction

Tab hairline on the active icon. Square slots invert to accent when selected. Confirm holds doctor, mode, time, need. Payment is Visa 4417. Waiting room is an explicit beat before the video stage.

## 10. Prototype

Vite + React 19. Local stack navigation. No backend.

```bash
npm install
npm run dev
```

## 11. Final prioritised flow

1. Home greeting + need CTA + hospital upcoming  
2. Need picker or own words  
3. Online vs hospital  
4. Doctor list (recommended + why)  
5. Profile + Book online  
6. Date rail + evening slots  
7. Check booking  
8. Payment  
9. Success  
10. Visits → prepare → waiting room → video  

## 12. Rationale

Booking a doctor is an emotional task. Meridian lowers cognitive load by asking for the problem first, then offering two honest ways to be seen, then a recommended clinician with a reason — not a grid of interchangeable faces.
