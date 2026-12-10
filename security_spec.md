# Security Specification — Laboratório Linguístico

## 1. Data Invariants
1. No unauthenticated client may read, list, create, update, or delete any user profile, experiment trial, or anatomical observation.
2. Every document under `/users/{userId}`, `/users/{userId}/trials/{trialId}`, and `/users/{userId}/observations/{observationId}` belongs strictly to `userId == request.auth.uid` with `request.auth.token.email_verified == true`.
3. Every `create` payload must validate exact allowed keys (`hasAll` + `hasOnly`), field types, string `.size()` bounds, valid ID regex (`^[a-zA-Z0-9_\\-]+$`), and server timestamp equality (`createdAt == request.time`).
4. `userId` / `uid` and `createdAt` are immutable across updates.

## 2. Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read on `/users/uid1/trials/t1`
2. Cross-user read on `/users/otherUid/trials/t1`
3. Unverified email write (`email_verified == false`)
4. Shadow field injection (`{ ..., isAdmin: true }`) on profile create
5. Identity spoofing (`{ userId: 'victimUid', ... }`) inside `/users/attackerUid/trials/t1`
6. Client-forged timestamp (`createdAt: new Date(0)`) instead of `request.time`
7. Oversized `note` (> 1000 chars) on `LabObservation`
8. Invalid `expId` (`exp99`) outside allowlist
9. Negative or non-numeric `reactionMs` (`-50` or `"fast"`)
10. Document ID poisoning (`trialId` > 128 chars or containing invalid symbols)
11. Unauthenticated list query on `/users/uid1/trials`
12. Mutating `createdAt` or `uid` on profile update
