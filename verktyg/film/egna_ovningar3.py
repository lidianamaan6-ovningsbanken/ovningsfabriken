"""Koreografi för spelövningar ur användarens tabell, omgång 2 (ny42–ny49). Ingen källa används.
Lag: orange och blue (spelande), joker (neutral, gul; används även för målvakt MV), tranare (kastare/tränare).
Mått i meter, origo uppe till vänster."""
from egen_motor import pl


def _ny42():
    O, B = "orange", "blue"
    return dict(
        title="Tre-zonsspel 8v8 – bygg, vänd, avsluta", area=(40, 30), pad=2.5, dur=11.0,
        lines=[((13.3, 0), (13.3, 30)), ((26.7, 0), (26.7, 30))],
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (6, 10)), (2.0, (6, 10))]),
            pl("O2", O, "2", [(0, (4, 20)), (2.0, (4, 20))]),
            pl("O3", O, "3", [(0, (10, 16)), (4.0, (18, 14)), (6.0, (18, 14))]),
            pl("O4", O, "4", [(0, (12, 6)), (4.0, (20, 6)), (6.0, (20, 6))]),
            pl("O5", O, "5", [(0, (18, 24)), (6.0, (24, 22))]),
            pl("O6", O, "6", [(0, (30, 14)), (8.0, (34, 14))]),
            pl("B1", B, "1", [(0, (8, 12)), (2.5, (10, 12)), (6, (10, 12))]),
            pl("B2", B, "2", [(0, (12, 18)), (4.0, (20, 17)), (6, (20, 17))]),
            pl("B3", B, "3", [(0, (20, 8)), (4.0, (24, 9)), (6, (24, 9))]),
            pl("B4", B, "4", [(0, (26, 14)), (6, (30, 13))]),
            pl("B5", B, "5", [(0, (30, 20)), (6, (32, 20))]),
            pl("B6", B, "6", [(0, (34, 8)), (6, (34, 8))]),
        ],
        balls=[[(0, "O1"), (2.0, "O1"), (3.0, "O2"), (4.0, "O3"), (6.0, "O3"), (7.0, "O6"), (8.0, "O6"), (9.2, (40, 15))]],
        counter=[(0, 11.0, lambda t: "Zon: %s" % ("1" if t < 4 else "2" if t < 7 else "3"))],
        captions=[(0, 2.0, "Tre zoner, 8 mot 8", "Bygg upp i första zonen · 40 × 30 m"),
                  (2.0, 4.0, "Spela vidare genom mittzonen", "Vänd spelet mot andra sidan"),
                  (4.0, 7.0, "Tredje zonen: hitta fri spelare", "Tålamod innan avslutet"),
                  (7.0, 11.0, "Avsluta på mål", "Ett poäng per mål")],
    )


def _ny43():
    O, B, G = "orange", "blue", "joker"
    return dict(
        title="MV-utkast → 3v2", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("MV", G, "MV", [(0, (2, 15)), (1.6, (2, 15)), (9, (2, 15))]),
            pl("O1", O, "1", [(0, (10, 9)), (1.6, (10, 9)), (3.8, (20, 12))]),
            pl("O2", O, "2", [(0, (12, 20)), (2.0, (14, 20)), (5.4, (22, 20))]),
            pl("O3", O, "3", [(0, (16, 16)), (5.4, (24, 16)), (7.2, (30, 15))]),
            pl("B1", B, "1", [(0, (24, 10)), (3.8, (23, 11)), (7.2, (27, 13))]),
            pl("B2", B, "2", [(0, (25, 20)), (5.4, (26, 19))]),
            pl("MVb", G, "MV", [(0, (38, 15)), (9, (38, 15))]),
        ],
        balls=[[(0, "MV"), (1.6, "MV"), (2.6, "O1"), (3.8, "O1"), (4.6, "O2"), (5.4, "O2"), (6.2, "O3"), (7.2, "O3"), (8.4, (40, 15))]],
        counter=[(1.6, 10.0, lambda t: "Målvaktsutkast: %s" % ("ja" if t >= 1.6 else "nej"))],
        captions=[(0, 1.6, "Målvakten startar snabbt", "Tre mot två · 40 × 30 m"),
                  (1.6, 3.8, "Utkast till första spelaren", "Hitta ytan framför löparen"),
                  (3.8, 5.4, "Två pass och bredd", "Ge kontringen tempo"),
                  (5.4, 8.4, "Avsluta mot målet", "Ett poäng för mål")],
    )


def _ny44():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="7v7 med jokrar", area=(35, 25), pad=2.5, dur=10.0,
        goals=[(0, 12.5, 6, "left"), (35, 12.5, 6, "right")],
        players=[
            pl("O1", O, "1", [(0, (8, 6)), (2.5, (10, 8)), (6, (14, 8))]),
            pl("O2", O, "2", [(0, (10, 18)), (2.5, (12, 17)), (6, (16, 17))]),
            pl("O3", O, "3", [(0, (14, 12)), (4.0, (20, 12)), (6, (22, 12))]),
            pl("O4", O, "4", [(0, (18, 5)), (6, (22, 6))]),
            pl("O5", O, "5", [(0, (18, 20)), (6, (22, 19))]),
            pl("J1", J, "J", [(0, (4, 12)), (2.0, (6, 12)), (4.0, (14, 14))]),
            pl("J2", J, "J", [(0, (31, 12)), (4.0, (28, 12)), (6, (28, 12))]),
            pl("B1", B, "1", [(0, (16, 10)), (4.0, (20, 9)), (6, (20, 9))]),
            pl("B2", B, "2", [(0, (20, 14)), (4.0, (22, 14))]),
            pl("B3", B, "3", [(0, (24, 6)), (6, (26, 7))]),
            pl("B4", B, "4", [(0, (24, 18)), (6, (26, 17))]),
            pl("B5", B, "5", [(0, (28, 12)), (6, (30, 12))]),
            pl("B6", B, "6", [(0, (16, 20)), (6, (18, 18))]),
        ],
        balls=[[(0, "O1"), (2.5, "O1"), (3.2, "J1"), (4.0, "O3"), (6.0, "O3"), (6.8, (35, 12.5))]],
        counter=[(4.0, 10.0, lambda t: "Övertal: %d mot %d" % (6, 6) if t < 6 else "Övertal: 7 mot 5")],
        captions=[(0, 2.5, "Sju mot sju med två jokrar", "Jokrarna spelar för laget med bollen · 35 × 25 m"),
                  (2.5, 4.0, "Jokern skapar övertag", "Spela till jokern när det är trångt"),
                  (4.0, 6.8, "Hitta den fria spelaren", "Övertaget ger en avslutning"),
                  (6.8, 10.0, "Mål: ett poäng", "Jokrarna byter sida efter varje avslut")],
    )


def _ny45():
    O, B = "orange", "blue"
    return dict(
        title="Frispark → kontring", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (30, 20)), (1.0, (30, 20))]),
            pl("O2", O, "2", [(0, (36, 12)), (3.0, (36, 12)), (5.0, (36, 12))]),
            pl("O3", O, "3", [(0, (34, 17)), (3.0, (34, 17)), (5.0, (30, 17))]),
            pl("O4", O, "4", [(0, (28, 8)), (3.0, (28, 8))]),
            pl("B1", B, "1", [(0, (33, 13)), (2.2, (25, 12)), (5, (25, 12))]),
            pl("B2", B, "2", [(0, (36, 20)), (3.0, (33, 20)), (5, (33, 20))]),
            pl("B3", B, "3", [(0, (22, 18)), (3.0, (18, 16)), (6.0, (12, 14))]),
            pl("B4", B, "4", [(0, (20, 8)), (3.0, (18, 6)), (6.0, (12, 8))]),
        ],
        balls=[[(0, "O1"), (1.0, "O1"), (2.0, "B1"), (2.4, "B1"), (3.2, "B3"), (4.6, "B3"), (6.0, "B4"), (8.0, (0, 15))]],
        counter=[(2.0, 10.0, lambda t: "Kontring: %s" % ("ja" if t >= 2.0 else "nej"))],
        captions=[(0, 1.0, "Frispark mot målet", "Orange slår in · 40 × 30 m"),
                  (1.0, 2.4, "Bollförlust: kontra", "Närmaste blå vinner bollen"),
                  (2.4, 4.6, "Snabb växling åt andra hållet", "Passa ut till kanten"),
                  (4.6, 8.0, "Avslut mot tomt mål", "Orange försöker stoppa kontringen")],
    )


def _ny46():
    O, B, T = "orange", "blue", "tranare"
    return dict(
        title="Inkast sista tredjedelen → inspel", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(40, 15, 8, "right")],
        players=[
            pl("K", T, "K", [(0, (32, 31)), (9, (32, 31))]),
            pl("O1", O, "1", [(0, (30, 22)), (2.0, (30, 22)), (4.0, (32, 20))]),
            pl("O2", O, "2", [(0, (34, 14)), (4.0, (34, 14)), (5.0, (34, 14))]),
            pl("O3", O, "3", [(0, (30, 16)), (5.0, (36, 12)), (7.0, (36, 12))]),
            pl("O4", O, "4", [(0, (24, 26)), (5.0, (28, 22))]),
            pl("B1", B, "1", [(0, (36, 18)), (4.0, (36, 16)), (7.0, (36, 14))]),
            pl("B2", B, "2", [(0, (38, 12)), (5.0, (38, 13))]),
            pl("B3", B, "3", [(0, (32, 10)), (5.0, (33, 12))]),
            pl("B4", B, "4", [(0, (26, 20)), (5.0, (28, 16))]),
        ],
        balls=[[(0, "K"), (2.0, "K"), (2.8, "O1"), (4.0, "O1"), (4.8, "O2"), (5.0, "O2"), (6.0, "O3"), (7.0, "O3"), (8.4, (40, 15))]],
        counter=[(2.0, 10.0, lambda t: "Inspel: %s" % ("ja" if t >= 6.0 else "nej"))],
        captions=[(0, 2.0, "Inkast i sista tredjedelen", "Tränaren kastar in · 40 × 30 m"),
                  (2.0, 4.0, "Första spelaren öppnar", "Rörelse i inkastzonen"),
                  (4.0, 6.0, "Inspel i boxen", "Ytan vid första stolpen"),
                  (6.0, 8.4, "Avsluta på första touch", "Ett poäng för mål")],
    )


def _ny47():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="Rondo 4v4+3", area=(25, 25), pad=2.5, dur=10.0,
        zones=[(6, 6, 19, 19)],
        players=[
            pl("O1", O, "1", [(0, (9, 9)), (2.0, (9, 9)), (6.0, (12, 9))]),
            pl("O2", O, "2", [(0, (16, 9)), (2.0, (16, 9)), (6.0, (16, 9))]),
            pl("O3", O, "3", [(0, (16, 16)), (2.0, (16, 16)), (6.0, (13, 16))]),
            pl("O4", O, "4", [(0, (9, 16)), (2.0, (9, 16)), (6.0, (9, 16))]),
            pl("B1", B, "1", [(0, (12, 8)), (2.0, (11, 10)), (6.0, (11, 9))]),
            pl("B2", B, "2", [(0, (13, 12)), (2.0, (13, 12)), (6.0, (13, 12))]),
            pl("B3", B, "3", [(0, (12, 17)), (2.0, (12, 17)), (6.0, (12, 17))]),
            pl("B4", B, "4", [(0, (9, 12)), (2.0, (9, 12)), (6.0, (9, 12))]),
            pl("J1", J, "J", [(0, (2, 12)), (6.0, (2, 12))]),
            pl("J2", J, "J", [(0, (22, 12)), (6.0, (22, 12))]),
            pl("J3", J, "J", [(0, (12, 2)), (6.0, (12, 2))]),
        ],
        balls=[[(0, "B1"), (2.0, "B1"), (2.6, "J1"), (3.8, "J1"), (4.4, "O2"), (6.0, "O2"), (6.6, "O3"), (9.0, "O3")]],
        counter=[(2.6, 10.0, lambda t: "Passningar i rad: %d" % sum(1 for a in [2.6, 4.4, 6.6] if a <= t))],
        captions=[(0, 2.0, "Rondo 4 mot 4 + 3 jokrar", "Ytor 25 × 25 m, jokrarna står utanför"),
                  (2.0, 3.8, "Bollvinst: blå", "Jokern ansluter till blå"),
                  (3.8, 6.6, "Orange pressar tillbaka", "Vinn bollen för att byta roll"),
                  (6.6, 10.0, "Fem passningar i rad: poäng", "Jokrarna spelar för laget med bollen")],
    )


def _ny48():
    O, B = "orange", "blue"
    return dict(
        title="5v4 → avslut", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (22, 20)), (2.0, (22, 20)), (4.0, (26, 16))]),
            pl("O2", O, "2", [(0, (26, 26)), (2.0, (26, 26)), (4.6, (30, 22))]),
            pl("O3", O, "3", [(0, (28, 12)), (4.0, (28, 12)), (5.6, (32, 14))]),
            pl("O4", O, "4", [(0, (30, 8)), (5.6, (32, 6))]),
            pl("O5", O, "5", [(0, (32, 22)), (5.6, (34, 16))]),
            pl("B1", B, "1", [(0, (26, 20)), (4.0, (27, 17))]),
            pl("B2", B, "2", [(0, (30, 14)), (5.6, (32, 14))]),
            pl("B3", B, "3", [(0, (34, 10)), (5.6, (36, 12))]),
            pl("B4", B, "4", [(0, (34, 22)), (5.6, (36, 20))]),
        ],
        balls=[[(0, "O1"), (2.0, "O1"), (2.8, "O2"), (4.6, "O2"), (5.2, "O5"), (6.4, "O5"), (7.2, (40, 15))]],
        counter=[(0, 10.0, lambda t: "Övertal: 5 mot 4")],
        captions=[(0, 2.0, "Fem mot fyra i anfallszonen", "Orange har övertag · 40 × 30 m"),
                  (2.0, 4.6, "Spela förbi försvarslinjen", "Passa till den fria spelaren"),
                  (4.6, 6.4, "Tvinga fram läget", "Överlasta en sida, sedan den andra"),
                  (6.4, 10.0, "Avsluta direkt", "Ett poäng för mål")],
    )


def _ny49():
    O, B, G = "orange", "blue", "joker"
    return dict(
        title="Uppbyggnad mot pressande 4-4-2", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("MV", G, "MV", [(0, (3, 15)), (2.0, (3, 15))]),
            pl("O1", O, "2", [(0, (8, 8)), (4.0, (8, 8))]),
            pl("O2", O, "3", [(0, (8, 22)), (4.0, (8, 22))]),
            pl("O3", O, "6", [(0, (14, 15)), (4.0, (14, 15)), (6.0, (14, 15))]),
            pl("O4", O, "8", [(0, (18, 11)), (6.0, (18, 11))]),
            pl("O5", O, "10", [(0, (22, 19)), (6.0, (26, 19))]),
            pl("O6", O, "11", [(0, (24, 7)), (6.0, (30, 7))]),
            pl("B1", B, "9", [(0, (12, 12)), (2.0, (12, 13)), (6.0, (12, 13))]),
            pl("B2", B, "10", [(0, (12, 18)), (2.0, (12, 17)), (6.0, (12, 17))]),
            pl("B3", B, "7", [(0, (18, 8)), (6.0, (18, 8))]),
            pl("B4", B, "8", [(0, (18, 22)), (6.0, (18, 22))]),
            pl("B5", B, "4", [(0, (22, 12)), (6.0, (22, 12))]),
            pl("B6", B, "5", [(0, (22, 18)), (6.0, (22, 18))]),
        ],
        balls=[[(0, "MV"), (2.0, "MV"), (2.8, "O1"), (3.6, "O1"), (4.4, "O3"), (5.4, "O3"), (6.4, "O6"), (7.6, "O6"), (8.4, (40, 15))]],
        counter=[(2.8, 10.0, lambda t: "Uppspel: %d pass" % sum(1 for a in [2.8, 4.4, 6.4] if a <= t))],
        captions=[(0, 2.0, "Målvakten bygger upp mot 4-4-2", "Fri yta mot två forwards · 40 × 30 m"),
                  (2.0, 3.6, "Sidospelaren tar emot", "Vänd spelet mot den fria sidan"),
                  (3.6, 6.4, "Mittfältet hittar ytan", "Ta er över mittlinjen med lugn"),
                  (6.4, 10.0, "Ytter i fart mot mål", "Avsluta när ni har övertag")],
    )


BYGGARE3 = {
    "ny42": _ny42, "ny43": _ny43, "ny44": _ny44, "ny45": _ny45,
    "ny46": _ny46, "ny47": _ny47, "ny48": _ny48, "ny49": _ny49,
}
