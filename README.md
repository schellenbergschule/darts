# Walk-On Darts

Ein Dartsspiel für den Browser: Spieler gestalten, zur Bühne laufen, selbst werfen und sich in der Karriere von der Kneipe bis zur Darts-WM hochspielen. Auch zu zweit an einem Gerät.

## Spielen

`index.html` über einen Webserver öffnen, zum Beispiel mit GitHub Pages oder lokal:

    python3 -m http.server

Danach im Browser `http://localhost:8000` öffnen. Es gibt nichts zu installieren und nichts zu bauen.

## Spielstände

Spielstände liegen nur im Browser. Mit „Spielstand mitnehmen“ bekommst du sie als Code und fügst sie an einem anderen Ort unter „Spielstand einfügen“ wieder ein. Eine neue Version des Spiels ändert daran nichts.

## Aufbau

- `index.html`: alle Bildschirme und das Aussehen
- `js/`: das Spiel, ohne Bibliotheken
- `ton/`: die Fangesänge

## Quellen

Die Stimmen der Fans stammen aus dem [VCTK Corpus](https://datashare.ed.ac.uk/handle/10283/3443), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), und wurden zum Gesang bearbeitet. Menge, Applaus und Klatschen: Aufnahmen von [OpenGameArt](https://opengameart.org), CC0. Die Melodien der Fangesänge sind überliefert. Alle Spieler, Turniere und Lieder im Spiel sind erfunden.
