// Haupt-Schleife für Tasten (A, B, Logo)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        // Vorwärts fahren
        xgo.move_xgo(50, 0)
    } else if (input.buttonIsPressed(Button.B)) {
        // Rückwärts fahren
        xgo.move_xgo(-50, 0)
    } else if (input.logoIsPressed()) {
        // Links drehen
        xgo.turn_xgo(-50)
    } else {
        // Wenn keine Taste gedrückt ist: Stoppen
        xgo.stop_xgo()
    }

    // Kurze Pause für Stabilität
    basic.pause(50)
})

// Separater Block für das Schütteln (Shake)
// Dies muss OUTSIDE des forever loops sein, um richtig zu funktionieren!
input.onGesture(Gesture.Shake, function () {
    // Einmalig rechts drehen beim Schütteln
    xgo.turn_xgo(50)
    // Optional: Kurz warten, damit die Bewegung ausgeführt wird
    basic.pause(500)
    xgo.stop_xgo()
})