# Game Systems Doc

## Mission System
**Types:** CAP, Intercept, Escort, Strike, SEAD/DEAD, CAS, Anti-ship, Recon.
**Planning:** Package composition, Route, Timing, ROE.
**Cost:** Ops cost + Fuel + Ordnance.
**Resolution:** Time-stepped simulation (Detection -> Intercept -> Engagement -> Defenses -> Damage -> RTB).

## Logistics & Realistic Movement
*   **Ground:** Move on roads (fast) or off-road (slow + attrition). Convoys can be ambushed.
*   **Supplies:** Fuel, Ammo, Spare parts. Depots store them.
*   **Flow:** Supply nodes -> Bases/Frontline. cutting lines reduces tempo.

## Fog of War & Sensors
*   **Visible:** Known units, Suspected contacts, Unknown areas.
*   **Sensors:** EWR sites, Mobile Radar, AWACS, Recon, Visual.
*   **Counterplay:** Radar off, Jamming, Decoys.

## AI Opponent
*   **Goals:** Protect economy, break logistics, maintain SAM belts, seek air superiority.
*   **Layers:** Strategic (broad front priorities), Operational (missions), Tactical (engagement).
*   **Personality:** Aggressive / Defensive / Deceptive / Economy-first.

## "Last 10%" Systems
1.  **Base Condition:** Readiness score gates sorties.
2.  **Base Damage:** Runway cratering, Fuel farm hits.
3.  **Pilot Quality:** Experience, Fatigue, Cohesion.
4.  **Smarter "Call it off":** Abort criteria (Bingo fuel, Tanker missing).
5.  **Weather/Time:** Day/Night/Storms affect detection/accuracy.
6.  **Threat Layering:** SAM belts + Fighter lanes.
7.  **Airspace Coordination:** Deconfliction lanes.
8.  **CSAR:** Recover downed pilots.
9.  **Munitions Limits:** Stockpiles matter.
10. **Naval Lethality:** Fleet positioning.
11. **Mid-mission Control:** Redirect, Divert, Hold, Egress.
