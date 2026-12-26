"""Koreografi för Övningsfabrikens egna övningsfilmer (ny01–ny20).
Varje funktion returnerar en dict som egen_motor.Ovning tar emot. Texten och upplägget är våra egna.
Lag: orange och blue (spelande lag), joker (gul), tranare (svart, "T"). Mått i meter, origo uppe till vänster."""
from egen_motor import pl


def _ny01():
    O, B = "orange", "blue"
    spelare = [
        pl("O1", O, "1", [(0, (4, 16)), (1.9, (4, 16))]),
        pl("O2", O, "2", [(0, (14, 6)), (4.0, (14, 6))]),
        pl("O3", O, "3", [(0, (6, 14)), (6.0, (6, 14))]),
        pl("O4", O, "4", [(0, (15, 15)), (8.4, (15, 15))]),
        pl("B1", B, "1", [(0, (2, 2)), (10, (2, 2))]),
        pl("B2", B, "2", [(0, (18, 2)), (10, (18, 2))]),
        pl("B3", B, "3", [(0, (2, 18)), (10, (2, 18))]),
        pl("B4", B, "4", [(0, (18, 18)), (10, (18, 18))]),
    ]
    boll = [(0, "O1"), (1.9, "O1"), (2.5, "O2"), (4.0, "O2"), (4.6, "O3"), (6.0, "O3"),
            (6.6, "O4"), (8.4, "O4"), (9.0, "O4")]
    return dict(
        title="Tre portar, tre tempon", area=(20, 20), pad=2.5, dur=10.0,
        players=spelare, balls=[boll],
        gates=[(0, 5, 3, "v"), (0, 10, 3, "v"), (0, 15, 3, "v"), (20, 5, 3, "v"), (20, 10, 3, "v"), (20, 15, 3, "v")],
        captions=[(0, 2.2, "Tre portar, tre tempon", "Fyra spelare · 20 × 20 m"),
                  (2.2, 4.4, "Första passningen: lugn", "Öppen kropp, titta över axeln"),
                  (4.4, 6.6, "Andra: snabb", "Passa innan försvararen är där"),
                  (6.6, 8.6, "Tredje: i farten", "Passa framför löparen"),
                  (8.6, 10.0, "Ett poäng per godkänd passning", "Tre i rad ger extra poäng")],
        counter=[(0, 10.0, lambda t: "Passningar: %d" % sum(1 for a in [2.5, 4.6, 6.6, 8.6] if a <= t))],
    )


def _ny02():
    O, B = "orange", "blue"
    return dict(
        title="Vänd spelet på tre passningar", area=(30, 25), pad=2.5, dur=11.0,
        zones=[(0, 0, 10, 25)], lines=[((10, 0), (10, 25)), ((20, 0), (20, 25))],
        goals=[(0, 12.5, 6, "left"), (30, 12.5, 6, "right")],
        players=[
            pl("O1", O, "1", [(0, (5, 8)), (11, (5, 8))]),
            pl("O2", O, "2", [(0, (6, 18)), (11, (6, 18))]),
            pl("O3", O, "3", [(0, (14, 20)), (7, (14, 20)), (9.5, (24, 20))]),
            pl("O4", O, "4", [(0, (13, 5)), (4, (14, 5)), (11, (14, 5))]),
            pl("O5", O, "5", [(0, (18, 12)), (4.5, (20, 12)), (11, (22, 12))]),
            pl("B1", B, "1", [(0, (12, 12)), (2.4, (13, 8)), (6, (19, 10)), (11, (19, 10))]),
            pl("B2", B, "2", [(0, (10, 18)), (4, (12, 16)), (11, (12, 16))]),
            pl("B3", B, "3", [(0, (18, 4)), (6, (20, 8)), (11, (20, 8))]),
            pl("B4", B, "4", [(0, (20, 16)), (7, (22, 16)), (11, (22, 16))]),
            pl("B5", B, "5", [(0, (16, 12)), (11, (16, 12))]),
        ],
        balls=[[(0, "O1"), (1.4, "O1"), (2.4, "O4"), (3.6, "O4"), (4.6, "O5"), (6.6, "O5"), (7.6, "O3"), (9.5, "O3")]],
        captions=[(0, 2.4, "Vänd spelet på tre passningar", "Tre zoner · 30 × 25 m"),
                  (2.4, 6.0, "Flytta från zon till zon", "Passa vidare innan försvararna stänger"),
                  (6.0, 9.5, "Mittzonen ger extra poäng", "Bara om någon redan står där"),
                  (9.5, 11.0, "Bollvinst: laget vänder", "Motståndarna får bollen där de vann den")],
    )


def _ny03():
    O, B = "orange", "blue"
    return dict(
        title="Inlägg och tre i straffområdet", area=(30, 25), pad=2.5, dur=10.0,
        lines=[((5, 0), (5, 10)), ((25, 0), (25, 10)), ((5, 10), (25, 10))],
        goals=[(15, 0, 7, "down")],
        players=[
            pl("W1", O, "K", [(0, (1, 14)), (2.5, (1, 14))]),
            pl("O2", O, "2", [(0, (9, 4)), (3.4, (9, 4)), (6.5, (9, 4))]),
            pl("O3", O, "3", [(0, (21, 4)), (6.5, (21, 4))]),
            pl("O1", O, "1", [(0, (15, 14)), (7, (15, 14))]),
            pl("B1", B, "1", [(0, (10, 7)), (3.6, (10, 4)), (6, (11, 3))]),
            pl("B2", B, "2", [(0, (20, 7)), (3.6, (20, 5)), (6, (19, 3))]),
        ],
        balls=[[(0, "W1"), (2.5, "W1"), (3.6, "O2"), (4.6, "O2"), (6.2, (15, -0.5))]],
        captions=[(0, 2.5, "Inlägg och tre i straffområdet", "Två försvarare i boxen · 30 × 25 m"),
                  (2.5, 4.6, "Kanten slår inlägg", "Försvararna stannar på linjen"),
                  (4.6, 6.6, "Avsluta direkt", "Ett andra touch ger 1 poäng"),
                  (6.6, 10.0, "Mål efter inlägg: 2 poäng", "Brutet inlägg? Ge bollen till kanten")],
    )


def _ny04():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Ta tillbaka på tre sekunder", area=(25, 20), pad=2.5, dur=10.0,
        players=[
            pl("O1", O, "1", [(0, (9, 10)), (1.9, (9, 10))]),
            pl("O2", O, "2", [(0, (13, 14)), (3.1, (13, 14)), (4.6, (13, 14))]),
            pl("O3", O, "3", [(0, (17, 14)), (3.1, (17, 14)), (5.8, (13, 9))]),
            pl("O4", O, "4", [(0, (7, 14)), (6.0, (7, 14))]),
            pl("B1", B, "1", [(0, (7, 6)), (6.0, (9, 9))]),
            pl("B2", B, "2", [(0, (12, 6)), (4.6, (13, 8)), (6.8, (13, 9))]),
            pl("B3", B, "3", [(0, (17, 6)), (6.0, (16, 9))]),
            pl("B4", B, "4", [(0, (14, 2)), (6.0, (15, 5))]),
            pl("J1", J, "J", [(0, (2, 10)), (6.0, (4, 10))]),
            pl("J2", J, "J", [(0, (23, 10)), (6.0, (21, 10))]),
        ],
        balls=[[(0, "O1"), (1.9, "O1"), (3.1, "O2"), (4.6, "B2"), (6.6, "B2"), (7.3, "O3"), (9.5, "O3")]],
        counter=[(4.6, 7.3, lambda t: "Tillbaka inom 3 s: %.1f" % max(0, 3 - (t - 4.6)))],
        captions=[(0, 2.4, "Ta tillbaka på tre sekunder", "Två lag om fyra + två jokrar"),
                  (2.4, 4.6, "Bollförlust: tre sekunder", "Tryck på bollhållaren direkt"),
                  (4.6, 7.3, "Täck passningsvägen", "Närmaste spelare pressar, de andra täcker"),
                  (7.3, 10.0, "Vinst inom tre sekunder: +1", "Jokrarna spelar alltid för bollhållaren")],
    )


def _ny05():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Gå till yta, inte till bollen", area=(40, 30), pad=2.5, dur=11.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (10, 15)), (2.4, (10, 15))]),
            pl("O2", O, "2", [(0, (10, 6)), (2, (16, 4)), (6.6, (24, 4)), (8, (24, 4))]),
            pl("O3", O, "3", [(0, (10, 24)), (4, (22, 24)), (8, (30, 24)), (9.4, (30, 24))]),
            pl("O4", O, "4", [(0, (16, 15)), (5, (22, 15)), (11, (24, 15))]),
            pl("O5", O, "5", [(0, (20, 8)), (5, (26, 8)), (11, (28, 8))]),
            pl("O6", O, "6", [(0, (22, 22)), (5, (28, 22)), (11, (30, 22))]),
            pl("J", J, "J", [(0, (12, 20)), (8, (20, 22))]),
            pl("B1", B, "1", [(0, (19, 12)), (11, (19, 12))]),
            pl("B2", B, "2", [(0, (20, 17)), (11, (20, 17))]),
            pl("B3", B, "3", [(0, (25, 14)), (11, (27, 14))]),
            pl("B4", B, "4", [(0, (27, 18)), (11, (27, 18))]),
            pl("B5", B, "5", [(0, (31, 12)), (11, (32, 12))]),
            pl("B6", B, "6", [(0, (30, 19)), (11, (34, 19))]),
        ],
        balls=[[(0, "O1"), (2.4, "O1"), (4.4, "O2"), (5.8, "O2"), (7.4, "O3"), (9.4, "O3"), (10.5, (40, 15))]],
        captions=[(0, 2.4, "Gå till yta, inte till bollen", "Två lag om sex + joker · 40 × 30 m"),
                  (2.4, 5.8, "Löp mot tom yta", "Flytta dig även när bollen är på andra sidan"),
                  (5.8, 9.4, "Stå inte still", "Två passningar från samma spelare utan rörelse = bollen går"),
                  (9.4, 11.0, "Mål: 1 poäng", "Jokern skjuter inte på mål")],
    )


def _ny06():
    O, B = "orange", "blue"
    return dict(
        title="Kontring från tre mot två", area=(40, 30), pad=2.5, dur=10.0,
        lines=[((20, 0), (20, 30))],
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("T", "tranare", "T", [(0, (19, 15)), (10, (19, 15))]),
            pl("O1", O, "1", [(0, (22, 14)), (1, (22, 14)), (6, (34, 10))]),
            pl("O2", O, "2", [(0, (24, 20)), (1, (24, 20)), (6, (33, 20))]),
            pl("O3", O, "3", [(0, (26, 8)), (1, (26, 8)), (6, (33, 8))]),
            pl("B1", B, "1", [(0, (27, 12)), (3, (27, 12)), (6, (30, 15))]),
            pl("B2", B, "2", [(0, (27, 18)), (3, (27, 18)), (6, (30, 17))]),
        ],
        balls=[[(0, "T"), (1, "T"), (1.6, "O1"), (3.0, "O1"), (3.6, "O2"), (5.0, "O2"), (5.8, (40, 15))]],
        counter=[(0, 6, lambda t: "Tid: %d s" % int(t))],
        captions=[(0, 2.4, "Kontring från tre mot två", "Tränaren spelar in bollen · 40 × 30 m"),
                  (2.4, 5.0, "Löp mot målet direkt", "Försvararna kommer tillbaka – gör det snabbt"),
                  (5.0, 6.8, "Avsluta innan de hinner", "Mål: 1 poäng"),
                  (6.8, 10.0, "Anfallet får 30 sekunder", "Vinner försvaret bollen spelas den bort")],
    )


def _ny07():
    O, B = "orange", "blue"
    return dict(
        title="Duell i korridor", area=(18, 22), pad=2.5, dur=10.0,
        lines=[((9, 0), (9, 20))],
        goals=[(4.5, 0, 6, "up"), (13.5, 0, 6, "up")],
        players=[
            pl("O1", O, "A", [(0, (4, 18)), (3, (3, 12)), (5, (5, 7)), (8, (4, 2))]),
            pl("B1", B, "V", [(0, (4, 14)), (3, (3, 11)), (5, (4, 7)), (6.4, (4, 5)), (9.5, (4, 6))]),
            pl("O2", O, "A", [(0, (13, 18)), (3, (13, 14)), (6, (13, 8)), (8, (13, 1))]),
            pl("B2", B, "V", [(0, (13, 13)), (3, (13, 11)), (6, (12, 8)), (8, (13, 5))]),
        ],
        balls=[[(0, "O1"), (5.4, "O1"), (6.2, "B1"), (9.5, "B1")],
               [(0, "O2"), (8.2, "O2"), (8.8, (13, -0.6))]],
        captions=[(0, 2.4, "Duell i korridor", "En mot en · 8 m breda korridorer"),
                  (2.4, 5.4, "Anfallaren dribblar", "Försvararen stänger av en sida"),
                  (5.4, 7.6, "Vänster: bollvinst +1", "Försvararen spelar bort bollen"),
                  (7.6, 10.0, "Höger: mål +1", "Anfallaren avslutar efter att ha dribblat förbi")],
    )


def _ny08():
    O, B = "orange", "blue"
    grupp = [("P1", O, "1", (2, 3)), ("P2", O, "2", (12, 2)), ("P3", O, "3", (3, 11)),
             ("P4", B, "1", (14, 12)), ("P5", B, "2", (8, 7)), ("P6", B, "3", (16, 4))]
    spelare, balls = [], []
    for k, (pid, lag, lab, (x0, y0)) in enumerate(grupp):
        keys = []
        for s in range(9):
            x = (x0 + s * 2.3 + k * 1.7) % 16 + 2
            y = (y0 + s * 1.9 + k * 2.3) % 11 + 2
            keys.append((s * 1.2, (x, y)))
        spelare.append(pl(pid, lag, lab, keys))
        balls.append([(0, pid), (10.8, pid)])
    return dict(
        title="Stopp och start på signal", area=(20, 15), pad=2.5, dur=11.0,
        players=spelare, balls=balls,
        captions=[(0, 2.6, "Stopp och start på signal", "Alla med en boll · 20 × 15 m"),
                  (2.6, 6.0, "Dribbla fritt", "Titta upp, undvik de andra"),
                  (6.0, 8.6, "Tränaren ropar en färg", "Gå till närmaste kon i färgen"),
                  (8.6, 11.0, "Stanna med foten på bollen", "Sist kvar får en utmaning")],
    )


def _ny09():
    O, B = "orange", "blue"
    return dict(
        title="Tvåfärgsrondo med vändning", area=(15, 15), pad=2.5, dur=10.0,
        players=[
            pl("O1", O, "1", [(0, (4, 14)), (9.5, (4, 14))]),
            pl("O2", O, "2", [(0, (8, 14)), (9.5, (8, 14))]),
            pl("O3", O, "3", [(0, (11, 14)), (9.5, (11, 14))]),
            pl("O4", O, "4", [(0, (13, 14)), (9.5, (13, 14))]),
            pl("B1", B, "1", [(0, (3, 1)), (9.5, (3, 1))]),
            pl("B2", B, "2", [(0, (6, 1)), (9.5, (6, 1))]),
            pl("B3", B, "3", [(0, (9, 1)), (9.5, (9, 1))]),
            pl("B4", B, "4", [(0, (12, 1)), (9.5, (12, 1))]),
        ],
        balls=[[(0, "O1"), (1.4, "O1"), (2.2, "B2"), (3.4, "B2"), (4.2, "O3"), (5.4, "O3"),
                (6.2, "O4"), (7.4, "O4"), (8.2, "B1"), (9.4, "B1")]],
        counter=[(0, 10.0, lambda t: "Passningar: %d" % sum(1 for a in [2.2, 4.2, 6.2, 8.2] if a <= t))],
        captions=[(0, 2.2, "Tvåfärgsrondo med vändning", "Två lag mittemot · 15 × 15 m"),
                  (2.2, 5.4, "Passa över fyrkanten", "Öppen kropp, vänd mot nästa sida"),
                  (5.4, 8.2, "Vänd spelet mellan sidorna", "Tre byten mellan sidorna = 2 poäng"),
                  (8.2, 10.0, "Tappad boll byter lag", "Ropa när du är fri")],
    )


def _ny10():
    O, B = "orange", "blue"
    return dict(
        title="Tre sekunder till nästa spelare", area=(35, 25), pad=2.5, dur=10.0,
        goals=[(17.5, 0, 8, "up"), (17.5, 25, 8, "down")],
        players=[
            pl("B1", B, "1", [(0, (18, 12)), (1.6, (18, 12)), (2.5, (19, 16)), (5.5, (22, 16))]),
            pl("B2", B, "2", [(0, (20, 11)), (1.8, (20, 11)), (5.0, (26, 10)), (8.0, (30, 12))]),
            pl("B3", B, "3", [(0, (12, 16)), (3.0, (12, 16)), (6.5, (20, 18))]),
            pl("B4", B, "4", [(0, (10, 8)), (6.5, (14, 10))]),
            pl("B5", B, "5", [(0, (24, 6)), (6.5, (24, 8))]),
            pl("O1", O, "1", [(0, (17, 13)), (1.8, (17, 13)), (4.8, (22, 22))]),
            pl("O2", O, "2", [(0, (10, 10)), (1.8, (10, 10)), (4.8, (12, 21))]),
            pl("O3", O, "3", [(0, (25, 9)), (1.8, (25, 9)), (4.8, (24, 19))]),
            pl("O4", O, "4", [(0, (18, 5)), (1.8, (18, 5)), (4.8, (18, 17))]),
            pl("O5", O, "5", [(0, (14, 14)), (1.8, (14, 14)), (4.8, (10, 21))]),
        ],
        balls=[[(0, "O1"), (1.6, "O1"), (1.8, "B2"), (3.4, "B2"), (4.0, "B3"), (6.5, "B3")]],
        counter=[(1.8, 4.8, lambda t: "Tre sekunder: %d" % max(0, 3 - int(t - 1.8)))],
        captions=[(0, 1.8, "Tre sekunder till nästa spelare", "Två lag om fem · 35 × 25 m"),
                  (1.8, 4.8, "Bollförlust: gå bakåt", "Närmaste laget springer mot sitt mål"),
                  (4.8, 7.0, "Stäng den viktigaste passningen", "Kvarvarande spelare täcker mitten"),
                  (7.0, 10.0, "Först tillbaka med bollen: +1", "Utan motstånd nära = extra poäng")],
    )


def _ny11():
    O, B = "orange", "blue"
    return dict(
        title="Vinkla kroppen före bollen", area=(25, 20), pad=2.5, dur=10.0,
        players=[
            pl("O1", O, "1", [(0, (4, 10)), (9.5, (4, 10))]),
            pl("O2", O, "2", [(0, (13, 4)), (2.6, (13, 4)), (9.5, (13, 4))]),
            pl("O3", O, "3", [(0, (21, 10)), (5.2, (21, 10)), (9.5, (21, 10))]),
            pl("O4", O, "4", [(0, (13, 16)), (7.8, (13, 16)), (9.5, (13, 16))]),
            pl("B1", B, "1", [(0, (8, 11)), (2.6, (10, 8)), (5.2, (16, 9))]),
            pl("B2", B, "2", [(0, (9, 16)), (5.2, (16, 14))]),
            pl("B3", B, "3", [(0, (17, 14)), (7.8, (18, 15))]),
        ],
        balls=[[(0, "O1"), (1.2, "O1"), (2.2, "O2"), (4.2, "O2"), (5.0, "O3"), (7.0, "O3"), (7.6, "O4"), (9.5, "O4")]],
        captions=[(0, 2.2, "Vinkla kroppen före bollen", "Fyra med boll, tre försvarare · 25 × 20 m"),
                  (2.2, 5.0, "Ta emot i vinkel", "Ser du båda sidor vet du vart du ska"),
                  (5.0, 7.6, "Första kontakten nära", "Bollen framför kroppen, inte under foten"),
                  (7.6, 10.0, "Godkänd passning: +1", "Bollen får inte stanna hos försvararna")],
    )


def _ny12():
    O, B = "orange", "blue"
    return dict(
        title="Två bollar, en yta", area=(30, 20), pad=2.5, dur=10.0,
        players=[
            pl("O1", O, "1", [(0, (6, 6)), (9.6, (6, 6))]),
            pl("O2", O, "2", [(0, (14, 4)), (9.6, (14, 4))]),
            pl("O3", O, "3", [(0, (24, 6)), (9.6, (24, 6))]),
            pl("O4", O, "4", [(0, (8, 15)), (9.6, (8, 15))]),
            pl("B1", B, "1", [(0, (16, 12)), (4.0, (16, 12)), (9.6, (18, 14))]),
            pl("B2", B, "2", [(0, (22, 14)), (9.6, (22, 14))]),
        ],
        balls=[[(0, "O1"), (1.6, "O1"), (2.4, "O2"), (4.0, "O2"), (4.8, "O3"), (7.2, "O3"), (7.8, "O1"), (9.6, "O1")],
               [(0, "O4"), (2.0, "O4"), (2.8, "O1"), (4.4, "O1"), (5.6, "O4"), (7.8, "O4"), (8.4, "O2"), (9.6, "O2")]],
        captions=[(0, 2.4, "Två bollar, en yta", "Fyra spelare, två bollar · 30 × 20 m"),
                  (2.4, 5.0, "Se båda bollarna", "Ropa när du är fri för nästa"),
                  (5.0, 7.8, "Flytta dig innan bollen kommer", "Stillastående spelare tappar bollen"),
                  (7.8, 10.0, "Passa till den som är fri", "Godkänd passning: +1")],
    )


def _ny13():
    O, B = "orange", "blue"
    return dict(
        title="Balansen efter bollförlust", area=(40, 30), pad=2.5, dur=11.0,
        lines=[((20, 0), (20, 30))],
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("B1", B, "1", [(0, (19, 15)), (2.0, (19, 15))]),
            pl("O1", O, "1", [(0, (22, 15)), (2.0, (22, 15)), (5, (22, 15))]),
            pl("O2", O, "2", [(0, (26, 9)), (5, (30, 10)), (11, (34, 10))]),
            pl("O3", O, "3", [(0, (27, 21)), (5, (30, 20)), (11, (34, 20))]),
            pl("O4", O, "4", [(0, (30, 15)), (11, (33, 15))]),
            pl("O5", O, "5", [(0, (34, 6)), (11, (36, 6))]),
            pl("O6", O, "6", [(0, (34, 24)), (11, (36, 24))]),
            pl("B2", B, "2", [(0, (25, 15)), (2.0, (25, 15)), (4.5, (23, 15)), (11, (23, 15))]),
            pl("B3", B, "3", [(0, (20, 8)), (4.5, (19, 11)), (11, (18, 11))]),
            pl("B4", B, "4", [(0, (20, 22)), (4.5, (19, 19)), (11, (18, 19))]),
            pl("B5", B, "5", [(0, (14, 15)), (4.5, (16, 13)), (11, (16, 13))]),
            pl("B6", B, "6", [(0, (28, 4)), (4.5, (24, 8)), (11, (23, 8))]),
        ],
        balls=[[(0, "B1"), (2.0, "B1"), (2.6, "O1"), (4.6, "O1"), (5.2, "O2"), (8.0, "O2")]],
        captions=[(0, 2.6, "Balansen efter bollförlust", "Blå tappar bollen · 40 × 30 m"),
                  (2.6, 4.8, "Närmaste trycker", "Ingen står still, alla rör sig mot bollen"),
                  (4.8, 8.0, "De andra täcker", "Passningsvägarna och avståndet mellan försvarare"),
                  (8.0, 11.0, "Tillbaka i form inom sex sekunder: +1", "Annars poäng till anfallet")],
    )


def _ny14():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Tryck på bollen, stäng vägen", area=(30, 25), pad=2.5, dur=10.0,
        goals=[(15, 25, 7, "down")],
        players=[
            pl("O1", O, "1", [(0, (15, 6)), (2.4, (15, 6))]),
            pl("O2", O, "2", [(0, (9, 6)), (2.4, (9, 6)), (6.0, (9, 6))]),
            pl("O3", O, "3", [(0, (21, 6)), (6.0, (21, 6))]),
            pl("B1", B, "1", [(0, (15, 10)), (2.4, (14, 8)), (6.0, (14, 8))]),
            pl("B2", B, "2", [(0, (9, 12)), (2.4, (10, 9)), (3.6, (9, 7)), (6.0, (9, 7))]),
            pl("B3", B, "3", [(0, (21, 12)), (6.0, (20, 11))]),
            pl("B4", B, "4", [(0, (15, 16)), (6.0, (15, 14))]),
            pl("J", J, "MV", [(0, (15, 22)), (6.0, (15, 22))]),
        ],
        balls=[[(0, "O1"), (2.4, "O1"), (3.6, "B2"), (6.0, "B2")]],
        counter=[(3.6, 10.0, lambda t: "Bollvinst: 1")],
        captions=[(0, 2.4, "Tryck på bollen, stäng vägen", "Fyra försvarare mot tre + målvakt · 30 × 25 m"),
                  (2.4, 3.6, "Pressa den närmaste", "Täck den bästa passningsvägen"),
                  (3.6, 6.0, "Bollvinst för försvaret", "Spela snabbt framåt"),
                  (6.0, 10.0, "Anfallet försöker igen", "Målvakten räddar eller startar ett nytt anfall")],
    )


def _ny15():
    O, B = "orange", "blue"
    return dict(
        title="Löpning bakom linjen", area=(40, 30), pad=2.5, dur=10.0,
        lines=[((0, 14), (40, 14))],
        goals=[(20, 0, 8, "up")],
        players=[
            pl("O1", O, "1", [(0, (20, 27)), (2.4, (20, 27))]),
            pl("O2", O, "2", [(0, (10, 20)), (2.0, (10, 19)), (4.5, (14, 6)), (8, (14, 6))]),
            pl("O3", O, "3", [(0, (28, 22)), (8, (28, 22))]),
            pl("O4", O, "4", [(0, (6, 22)), (8, (6, 22))]),
            pl("O5", O, "5", [(0, (34, 22)), (8, (34, 22))]),
            pl("B1", B, "1", [(0, (6, 14)), (10, (6, 14))]),
            pl("B2", B, "2", [(0, (14, 14)), (10, (14, 14))]),
            pl("B3", B, "3", [(0, (20, 14)), (4.5, (17, 10)), (10, (17, 10))]),
            pl("B4", B, "4", [(0, (26, 14)), (10, (26, 14))]),
            pl("B5", B, "5", [(0, (34, 14)), (10, (34, 14))]),
        ],
        balls=[[(0, "O1"), (2.4, "O1"), (4.5, "O2"), (8.0, "O2"), (8.8, (20, 1))]],
        captions=[(0, 2.4, "Löpning bakom linjen", "Fem mot fem + två mål · 40 × 30 m"),
                  (2.4, 4.5, "Starta när bollen lämnar foten", "Löp i en rak linje bakom försvararen"),
                  (4.5, 7.6, "Ta emot i farten", "Bollhållaren väntar på rätt läge"),
                  (7.6, 10.0, "Bakom linjen: 2 poäng", "Annars 1 poäng")],
    )


def _ny16():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Två passningar, sedan avslut", area=(30, 25), pad=2.5, dur=9.0,
        goals=[(15, 0, 7, "up")],
        players=[
            pl("O1", O, "1", [(0, (10, 16)), (1.5, (10, 16))]),
            pl("O2", O, "2", [(0, (18, 14)), (1.5, (18, 14)), (3.0, (18, 14))]),
            pl("O3", O, "3", [(0, (20, 12)), (3.0, (20, 12)), (4.4, (20, 8))]),
            pl("O4", O, "4", [(0, (6, 10)), (9, (6, 10))]),
            pl("B1", B, "1", [(0, (13, 13)), (3.0, (17, 12)), (9, (17, 12))]),
            pl("B2", B, "2", [(0, (16, 9)), (3.0, (18, 8)), (9, (18, 8))]),
            pl("B3", B, "3", [(0, (9, 14)), (3.0, (12, 11)), (9, (12, 11))]),
            pl("J", J, "MV", [(0, (15, 1)), (9, (15, 1))]),
        ],
        balls=[[(0, "O1"), (1.5, "O1"), (2.4, "O2"), (3.0, "O2"), (3.8, "O3"), (4.4, "O3"), (5.4, (15, -0.5))]],
        counter=[(0, 9.0, lambda t: "Passningar: %d" % sum(1 for a in [2.4, 3.8] if a <= t))],
        captions=[(0, 2.4, "Två passningar, sedan avslut", "Målvakt och tre mot tre · 30 × 25 m"),
                  (2.4, 4.4, "Andra passningen: framåt", "Försvarare pressar, avsluta direkt"),
                  (4.4, 6.0, "Avslut inom två touch", "Mål efter två passningar: 2 poäng"),
                  (6.0, 9.0, "Målvakten räddar", "Startar nytt anfall med bollen")],
    )


def _ny17():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Starta från målvakten", area=(30, 25), pad=2.5, dur=10.0,
        goals=[(15, 25, 7, "down")],
        players=[
            pl("MV", J, "MV", [(0, (15, 22)), (1.4, (15, 22)), (3.0, (15, 22))]),
            pl("O1", O, "1", [(0, (5, 15)), (1.4, (5, 15)), (7, (5, 15))]),
            pl("O2", O, "2", [(0, (10, 12)), (3.0, (10, 12)), (9, (10, 12))]),
            pl("O3", O, "3", [(0, (25, 15)), (4.5, (25, 15)), (9, (25, 15))]),
            pl("O4", O, "4", [(0, (20, 18)), (9, (20, 18))]),
            pl("B1", B, "1", [(0, (12, 7)), (3.2, (12, 12)), (9, (12, 12))]),
            pl("B2", B, "2", [(0, (20, 6)), (3.2, (22, 13)), (9, (22, 13))]),
            pl("B3", B, "3", [(0, (6, 4)), (3.2, (7, 9)), (9, (7, 9))]),
        ],
        balls=[[(0, "MV"), (1.4, "MV"), (2.4, "O1"), (3.0, "O1"), (4.0, "O2"), (4.5, "O2"),
                (5.6, "O3"), (7.0, "O3"), (7.6, "O4"), (9.0, "O4")]],
        counter=[(0, 10.0, lambda t: "Passningar: %d" % sum(1 for a in [2.4, 4.0, 5.6, 7.6] if a <= t))],
        captions=[(0, 2.4, "Starta från målvakten", "Två alternativ hela tiden · 30 × 25 m"),
                  (2.4, 5.6, "Bredda innan du spelar framåt", "Välj den fria spelaren, inte den närmaste"),
                  (5.6, 8.0, "Tre passningar, sedan framåt", "Pressande får inte gå in i boxen"),
                  (8.0, 10.0, "Tappad boll: byt roller", "Pressande och anfall byter plats")],
    )


def _ny18():
    O, B = "orange", "blue"
    return dict(
        title="Tredje mannen i rörelse", area=(35, 25), pad=2.5, dur=9.5,
        goals=[(0, 12.5, 6, "left"), (35, 12.5, 6, "right")],
        players=[
            pl("A", O, "1", [(0, (10, 12)), (1.2, (10, 12))]),
            pl("B", O, "2", [(0, (17, 12)), (1.2, (17, 12)), (3.4, (17, 12))]),
            pl("C", O, "3", [(0, (22, 21)), (1.2, (22, 21)), (3.4, (25, 8)), (9, (25, 8))]),
            pl("D1", B, "1", [(0, (14, 8)), (9, (14, 8))]),
            pl("D2", B, "2", [(0, (19, 17)), (9, (19, 17))]),
            pl("D3", B, "3", [(0, (27, 14)), (3.4, (27, 11)), (9, (27, 11))]),
            pl("D4", B, "4", [(0, (6, 16)), (9, (6, 16))]),
        ],
        balls=[[(0, "A"), (1.2, "A"), (2.2, "B"), (3.4, "B"), (4.6, "C"), (9, "C")]],
        counter=[(1.2, 9.5, lambda t: "Tredje mannen: %s" % ("ja" if t >= 4.6 else "väntar"))],
        captions=[(0, 2.4, "Tredje mannen i rörelse", "Tre spelare i zon · 35 × 25 m"),
                  (2.4, 4.6, "Den första passar och står kvar", "Den andra spelar vidare"),
                  (4.6, 7.4, "Den tredje springer in", "Passningen går direkt till löparen"),
                  (7.4, 9.5, "Genomförd: 1 poäng", "Passningen får inte gå via den andra")],
    )


def _ny19():
    O, B = "orange", "blue"
    grupp = [("P1", O, "1", (3, 3)), ("P2", O, "2", (16, 3)), ("P3", B, "1", (3, 16)), ("P4", B, "2", (16, 16))]
    spelare, balls = [], []
    for k, (pid, lag, lab, (x0, y0)) in enumerate(grupp):
        vx = 1 if x0 < 10 else -1
        vy = 1 if y0 < 10 else -1
        keys = []
        for s in range(10):
            x = x0 + (s % 4) * 1.6 * vx + k * 0.4
            y = y0 + (s % 3) * 1.8 * vy
            keys.append((float(s), (min(max(x, 1), 19), min(max(y, 1), 19))))
        spelare.append(pl(pid, lag, lab, keys))
        balls.append([(0, pid), (9.4, pid)])
    return dict(
        title="Arbete och vila med boll", area=(20, 20), pad=2.5, dur=10.0,
        players=spelare, balls=balls,
        captions=[(0, 2.4, "Arbete och vila med boll", "Trettio sekunder arbete, trettio vila · 20 × 20 m"),
                  (2.4, 6.0, "Dribbla mellan stationerna", "Bollen nära foten, titta upp mellan koner"),
                  (6.0, 8.0, "Vila aktivt", "Gå och andas, gör en extra touch-uppgift"),
                  (8.0, 10.0, "Byt station när tiden tar slut", "Tränaren räknar")],
    )


def _ny20():
    O, B = "orange", "blue"
    return dict(
        title="Tre mot en i kanten", area=(15, 25), pad=2.5, dur=10.0,
        lines=[((0, 0), (0, 25))],
        goals=[(10, 0, 6, "up")],
        players=[
            pl("O1", O, "1", [(0, (2, 22)), (2.2, (2, 22)), (5.2, (2, 22))]),
            pl("O2", O, "2", [(0, (6, 14)), (3.2, (6, 14)), (5.2, (9, 5))]),
            pl("O3", O, "3", [(0, (2, 8)), (3.2, (2, 8)), (5.2, (2, 8))]),
            pl("B1", B, "1", [(0, (6, 18)), (3.2, (4, 14)), (7.2, (4, 12))]),
        ],
        balls=[[(0, "O1"), (2.2, "O1"), (3.2, "O3"), (5.2, "O3"), (6.2, "O2"), (7.6, "O2"), (8.4, (10, -0.6))]],
        captions=[(0, 2.2, "Tre mot en i kanten", "Tre anfallare, en försvarare · 15 × 25 m"),
                  (2.2, 3.2, "Håll bollen ytterst", "Trycket kommer, du har tid"),
                  (3.2, 5.2, "Vänd inåt när försvararen står fel", "Tre passningar på kanten"),
                  (5.2, 8.4, "Inlägg eller genomskärning: +1", "Mål: +2")],
    )


BYGGARE = {
    "ny01": _ny01, "ny02": _ny02, "ny03": _ny03, "ny04": _ny04, "ny05": _ny05,
    "ny06": _ny06, "ny07": _ny07, "ny08": _ny08, "ny09": _ny09, "ny10": _ny10,
    "ny11": _ny11, "ny12": _ny12, "ny13": _ny13, "ny14": _ny14, "ny15": _ny15,
    "ny16": _ny16, "ny17": _ny17, "ny18": _ny18, "ny19": _ny19, "ny20": _ny20,
}


def ny01():
    return _ny01()
