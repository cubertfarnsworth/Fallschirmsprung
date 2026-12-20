# Fallschirm-Flugkurve

Browser-Applet zur Untersuchung einer idealisierten Fallkurve: Parabel für den freien Fall, anschließend Gerade für den gleichmäßigen Sinkflug.

## Start
`index.html` direkt im Browser öffnen. Keine Installation und kein Server erforderlich.

## Parameter
- Anfangshöhe `h₀`
- Anfangs-Sinkgeschwindigkeit `v₀`
- Krümmung `k`
- Öffnungszeitpunkt `tₒ`
- Sinkgeschwindigkeit nach dem Öffnen `vG`

## Mathematisches Modell
Vor der Öffnung: `h(t) = h₀ − v₀·t − k·t²` für `0 ≤ t ≤ tₒ`.

Öffnungshöhe: `hₒ = h₀ − v₀·tₒ − k·tₒ²`.

Nach der Öffnung: `h(t) = hₒ − vG·(t − tₒ)` für `t ≥ tₒ`.

Das Modell ist am Übergang stetig: Die Höhe ist links und rechts des Öffnungszeitpunkts gleich. Die Steigung darf sich ändern.

## GitHub Pages
1. Neues Repository erstellen, z. B. `fallschirm-flugkurve`.
2. `index.html`, `style.css`, `script.js` und `README.md` in den Stammordner hochladen.
3. **Settings → Pages → Deploy from a branch** auswählen.
4. Branch `main`, Ordner `/ (root)` auswählen und speichern.
5. Die Seite wird unter `https://DEIN-NAME.github.io/fallschirm-flugkurve/` veröffentlicht.

## Hinweis
Didaktisches Funktionsmodell, keine realistische physikalische Simulation. Luftwiderstand, Endgeschwindigkeit, Schirmfüllphase, Wind und horizontale Bewegung werden nicht modelliert.
