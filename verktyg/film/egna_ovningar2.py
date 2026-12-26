"""Koreografi för spelövningar ur användarens tabell (ny34–ny41). Ingen källa används.
Lag: orange och blue (spelande), joker (neutral, gul), tranare (kastare/tränare). Mått i meter, origo uppe till vänster."""
from egen_motor import pl


def _ny34():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="4v2+2 väggar i två zoner", area=(30, 20), pad=2.5, dur=11.0,
        lines=[((15, 0), (15, 20))],
        players=[
            pl("O1", O, "1", [(0, (6, 10)), (2.0, (6, 10))]),
            pl("O2", O, "2", [(0, (4, 16)), (2.0, (4, 16)), (3.5, (4, 16))]),
            pl("O3", O, "3", [(0, (10, 4)), (5.5, (10, 4))]),
            pl("O4", O, "4", [(0, (12, 15)), (4.5, (16, 14)), (6.5, (16, 14))]),
            pl("B1", B, "1", [(0, (8, 10)), (2.5, (9, 12)), (6, (9, 12))]),
            pl("B2", B, "2", [(0, (10, 15)), (4.0, (12, 14)), (6, (12, 14))]),
            pl("J1", J, "J", [(0, (1, 10)), (3.5, (1, 10)), (6, (1, 10))]),
            pl("J2", J, "J", [(0, (29, 10)), (6.5, (29, 10)), (9, (29, 10))]),
        ],
        balls=[[(0, "O1"), (2.0, "O1"), (2.8, "O2"), (3.5, "O2"), (4.3, "J1"), (4.9, "J1"), (5.6, "O4"),
                (6.5, "O4"), (8.4, "J2"), (9.0, "J2")]],
        counter=[(6.5, 11.0, lambda t: "Sidbyten: %d" % (int(t >= 6.5) + int(t >= 8.4)))],
        captions=[(0, 2.0, "4 mot 2 + 2 väggar", "Poäng när bollen byter zon · 30 × 20 m"),
                  (2.0, 4.3, "Spela mot väggen", "Väggen spelar alltid för laget med bollen"),
                  (4.3, 6.5, "Byt zon genom mitten", "Passera linjen för att byta sida"),
                  (6.5, 9.0, "Byte av sida: poäng", "Väggen i bortre zonen tar emot"),
                  (9.0, 11.0, "Spelet fortsätter", "Nytt byte ger extra poäng")],
    )


def _ny35():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="6v4+2 MV – två halvor", area=(40, 30), pad=2.5, dur=11.0,
        lines=[((20, 0), (20, 30))],
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (8, 8)), (1.8, (8, 8))]),
            pl("O2", O, "2", [(0, (6, 20)), (4.0, (6, 20))]),
            pl("O3", O, "3", [(0, (14, 20)), (1.8, (14, 20)), (4.0, (14, 20))]),
            pl("O4", O, "4", [(0, (22, 12)), (3.6, (22, 12)), (5.5, (26, 12))]),
            pl("O5", O, "5", [(0, (10, 14)), (5.5, (10, 14))]),
            pl("O6", O, "6", [(0, (30, 22)), (5.8, (30, 22)), (7.5, (34, 22))]),
            pl("B1", B, "1", [(0, (18, 12)), (4.5, (22, 14))]),
            pl("B2", B, "2", [(0, (24, 20)), (5.5, (28, 18))]),
            pl("B3", B, "3", [(0, (24, 8)), (5.5, (30, 10))]),
            pl("B4", B, "4", [(0, (12, 8)), (5.5, (16, 10))]),
            pl("MV1", J, "MV", [(0, (1, 15)), (9, (1, 15))]),
            pl("MV2", J, "MV", [(0, (39, 15)), (9, (39, 15))]),
        ],
        balls=[[(0, "O1"), (1.8, "O1"), (3.0, "O3"), (4.0, "O3"), (4.6, "O4"), (5.5, "O4"), (6.4, "O6"), (7.5, "O6"),
                (8.5, (39, 15))]],
        counter=[(1.8, 11.0, lambda t: "Sidbyten: %d" % sum(1 for a in [3.0, 4.6, 6.4] if a <= t))],
        captions=[(0, 1.8, "6 mot 4 + 2 målvakter", "Två halvor, två mål · 40 × 30 m"),
                  (1.8, 4.6, "Spela snabbt över mitten", "Passningar som förflyttar bollen"),
                  (4.6, 7.5, "Snabb sidoförflyttning", "Hitta den öppna ytan på andra sidan"),
                  (7.5, 11.0, "Avslut på mål: poäng", "Målvakten räddar och startar om")],
    )


def _ny36():
    O, B = "orange", "blue"
    return dict(
        title="5v3 rondo med sidbyte", area=(25, 25), pad=2.5, dur=10.0,
        zones=[(6, 6, 19, 19)],
        players=[
            pl("O1", O, "1", [(0, (3, 12)), (2.0, (3, 12)), (6.0, (3, 12))]),
            pl("O2", O, "2", [(0, (12, 3)), (2.0, (12, 3)), (6.0, (12, 3))]),
            pl("O3", O, "3", [(0, (22, 12)), (2.0, (22, 12)), (6.0, (22, 12))]),
            pl("O4", O, "4", [(0, (12, 22)), (2.0, (12, 22)), (6.0, (12, 22))]),
            pl("O5", O, "5", [(0, (5, 6)), (2.0, (5, 6)), (6.0, (5, 6))]),
            pl("B1", B, "1", [(0, (9, 10)), (2.0, (10, 11)), (6.0, (16, 14))]),
            pl("B2", B, "2", [(0, (14, 13)), (2.0, (13, 12)), (6.0, (10, 10))]),
            pl("B3", B, "3", [(0, (12, 16)), (2.0, (12, 16)), (6.0, (12, 16))]),
        ],
        balls=[[(0, "O1"), (2.0, "O1"), (2.6, "B1"), (3.4, "B1"), (4.2, "O3"), (5.4, "O3"), (6.2, "O4"), (9.0, "O4")]],
        counter=[(0, 10.0, lambda t: "Sidbyten: %d" % sum(1 for a in [4.2] if a <= t))],
        captions=[(0, 2.0, "5 mot 3 i rondo med sidbyte", "Orange har bollen · 25 × 25 m"),
                  (2.0, 4.2, "Blå vinner bollen", "Spelar den med ett sidbyte"),
                  (4.2, 6.2, "Vänd direkt till andra sidan", "Sidbyte ger poäng till orange"),
                  (6.2, 10.0, "Vinn tillbaka och vänd igen", "Byt roller vid varje bollvinst")],
    )


def _ny37():
    O, B, J = "orange", "blue", "joker"
    return dict(
        title="3v3+2 till 4v4", area=(30, 25), pad=2.5, dur=10.0,
        goals=[(0, 12.5, 6, "left"), (30, 12.5, 6, "right")],
        players=[
            pl("O1", O, "1", [(0, (9, 8)), (3.0, (9, 8)), (6, (14, 8))]),
            pl("O2", O, "2", [(0, (9, 16)), (3.0, (9, 16)), (6, (14, 16))]),
            pl("O3", O, "3", [(0, (12, 12)), (2.5, (12, 12)), (4.0, (13, 12)), (6, (14, 12))]),
            pl("B1", B, "1", [(0, (16, 8)), (6, (16, 8))]),
            pl("B2", B, "2", [(0, (17, 16)), (2.5, (14, 13)), (6, (14, 12))]),
            pl("B3", B, "3", [(0, (21, 12)), (6, (22, 12))]),
            pl("B4", B, "4", [(0, (24, 6)), (4.5, (24, 6)), (7.5, (20, 10))]),
            pl("J1", J, "J", [(0, (5, 12)), (3.0, (5, 12)), (4.2, (9, 12)), (6, (9, 12))]),
            pl("J2", J, "J", [(0, (25, 18)), (4.0, (25, 18)), (5.0, (17, 18)), (6, (17, 18))]),
        ],
        balls=[[(0, "O3"), (2.5, "O3"), (3.2, "B2"), (4.0, "O3"), (4.8, "J1"), (6.0, "J1")]],
        counter=[(4.0, 10.0, lambda t: "Överläge: %s" % ("4 mot 3" if t < 7.5 else "4 mot 4"))],
        captions=[(0, 2.5, "3 mot 3 + 2 jokrar", "Jokrarna spelar för laget med bollen · 30 × 25 m"),
                  (2.5, 4.0, "Bollvinst: orange", "Jokrarna ansluter direkt"),
                  (4.0, 7.5, "Kontra med överläge", "Fyra mot tre, sedan fyra mot fyra"),
                  (7.5, 10.0, "Avsluta inom 8 sekunder", "Mål ger ett poäng")],
    )


def _ny38():
    O, B = "orange", "blue"
    return dict(
        title="5-sekundersregel 6v6", area=(30, 20), pad=2.5, dur=10.0,
        goals=[(0, 10, 6, "left"), (30, 10, 6, "right")],
        players=[
            pl("O1", O, "1", [(0, (10, 10)), (1.2, (10, 10)), (2.0, (14, 12))]),
            pl("O2", O, "2", [(0, (6, 14)), (1.2, (6, 14)), (2.4, (10, 13))]),
            pl("O3", O, "3", [(0, (14, 6)), (1.2, (14, 6)), (3.2, (16, 9))]),
            pl("O4", O, "4", [(0, (20, 14)), (4.0, (20, 14))]),
            pl("O5", O, "5", [(0, (22, 6)), (4.0, (22, 6))]),
            pl("O6", O, "6", [(0, (4, 4)), (4.0, (4, 4))]),
            pl("B1", B, "1", [(0, (9, 10)), (1.2, (9, 10)), (2.0, (11, 10)), (4.5, (14, 10))]),
            pl("B2", B, "2", [(0, (16, 14)), (1.2, (16, 14)), (4.5, (18, 12))]),
            pl("B3", B, "3", [(0, (18, 6)), (4.5, (20, 8))]),
            pl("B4", B, "4", [(0, (24, 12)), (4.5, (24, 12))]),
            pl("B5", B, "5", [(0, (26, 6)), (4.5, (26, 6))]),
            pl("B6", B, "6", [(0, (26, 16)), (4.5, (26, 16))]),
        ],
        balls=[[(0, "O1"), (1.2, "O1"), (2.0, "B1"), (4.5, "B1")]],
        counter=[(1.2, 6.2, lambda t: "Återerövring: %d s kvar" % max(0, 5 - int(t - 1.2)))],
        captions=[(0, 1.2, "5-sekundersregel 6 mot 6", "Två mål, 30 × 20 m"),
                  (1.2, 3.2, "Bollförlust: fem sekunder", "Närmaste spelare pressar direkt"),
                  (3.2, 4.5, "Täck passningsvägarna", "Ingen kvar som bara står"),
                  (4.5, 6.2, "Återerövring inom fem sekunder", "Lyckas ni: bollen är er"),
                  (6.2, 10.0, "Misslyckas ni: byt till försvar", "Ställ upp i lag-form direkt")],
    )


def _ny39():
    O, B, T = "orange", "blue", "tranare"
    return dict(
        title="Inkast → kontring", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("K", T, "K", [(0, (20, -1)), (10, (20, -1))]),
            pl("O1", O, "1", [(0, (18, 5)), (1.5, (18, 5)), (4.0, (22, 9))]),
            pl("O2", O, "2", [(0, (14, 10)), (4.0, (14, 10))]),
            pl("O3", O, "3", [(0, (24, 9)), (4.0, (26, 12))]),
            pl("O4", O, "4", [(0, (10, 16)), (4.0, (10, 16))]),
            pl("B1", B, "1", [(0, (22, 6)), (2.5, (22, 6)), (4.0, (22, 6))]),
            pl("B2", B, "2", [(0, (22, 12)), (2.5, (23, 12)), (4.0, (22, 12))]),
            pl("B3", B, "3", [(0, (16, 18)), (4.5, (14, 14)), (7.0, (12, 14))]),
            pl("B4", B, "4", [(0, (28, 20)), (4.5, (26, 18)), (8.0, (26, 18))]),
        ],
        balls=[[(0, "K"), (1.5, "K"), (2.4, "O1"), (3.6, "O1"), (4.4, "B2"), (4.9, "B2"), (6.0, "B3"), (7.0, "B3"),
                (9.0, (40, 15))]],
        counter=[(4.4, 9.0, lambda t: "Kontring: %d s" % max(0, int(t - 4.4)))],
        captions=[(0, 1.5, "Inkast offensivt", "Tränaren kastar in · 40 × 30 m"),
                  (1.5, 3.6, "Första passningen är tajt", "Spela till ytan, inte till marken"),
                  (3.6, 5.0, "Bollförlust: kontra", "Närmaste spelare vinner bollen"),
                  (5.0, 9.0, "Kontringen mot tomt mål", "Tre passningar, sedan avslut")],
    )


def _ny40():
    O, B = "orange", "blue"
    return dict(
        title="Hörna → kontring", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("O1", O, "1", [(0, (40, 0)), (1.0, (40, 0))]),
            pl("O2", O, "2", [(0, (34, 12)), (6.0, (34, 12))]),
            pl("O3", O, "3", [(0, (36, 18)), (6.0, (36, 18))]),
            pl("O4", O, "4", [(0, (30, 14)), (6.0, (30, 14))]),
            pl("O5", O, "5", [(0, (28, 24)), (6.0, (28, 24)), (8.0, (20, 24))]),
            pl("O6", O, "6", [(0, (12, 22)), (6.0, (14, 24))]),
            pl("B1", B, "1", [(0, (37, 12)), (3.0, (36, 13))]),
            pl("B2", B, "2", [(0, (36, 16)), (3.0, (36, 16))]),
            pl("B3", B, "3", [(0, (32, 14)), (3.0, (33, 14))]),
            pl("B4", B, "4", [(0, (20, 16)), (3.2, (16, 22)), (4.5, (14, 20))]),
            pl("B5", B, "5", [(0, (30, 8)), (3.0, (28, 4)), (7.0, (18, 8))]),
        ],
        balls=[[(0, "O1"), (1.0, "O1"), (2.4, (34, 14)), (3.0, "B2"), (3.2, "B2"), (4.0, "B4"), (6.0, "B4"),
                (6.8, (12, 6))]],
        counter=[(3.0, 10.0, lambda t: "Restförsvar: %d kvar" % (3 if t < 3.0 else 2))],
        captions=[(0, 1.0, "Offensiv hörna", "Orange slår in · 40 × 30 m"),
                  (1.0, 3.0, "Blå rensar", "Ut till den fria spelaren"),
                  (3.0, 6.0, "Kontring mot tomt mål", "Blå går direkt mot mål"),
                  (6.0, 10.0, "Orange: restförsvar", "Två spelare stannar kvar bakom bollen")],
    )


def _ny41():
    O, B = "orange", "blue"
    return dict(
        title="Hörna med restförsvar → uppbyggnad", area=(40, 30), pad=2.5, dur=10.0,
        goals=[(0, 15, 8, "left"), (40, 15, 8, "right")],
        players=[
            pl("B1", B, "1", [(0, (37, 12)), (3.0, (36, 13))]),
            pl("B2", B, "2", [(0, (36, 16)), (3.0, (36, 16))]),
            pl("B3", B, "3", [(0, (32, 14)), (3.0, (33, 14))]),
            pl("O1", O, "1", [(0, (30, 14)), (3.0, (24, 16)), (6.0, (24, 16))]),
            pl("O2", O, "2", [(0, (26, 6)), (3.5, (26, 6)), (6.0, (30, 4))]),
            pl("O3", O, "3", [(0, (24, 24)), (3.0, (24, 24)), (6.0, (30, 24))]),
            pl("O4", O, "4", [(0, (20, 14)), (6.0, (22, 12))]),
            pl("O5", O, "5", [(0, (10, 14)), (6.0, (10, 14))]),
            pl("O6", O, "6", [(0, (4, 15)), (6.0, (4, 15))]),
        ],
        balls=[[(0, "B3"), (3.0, "B3"), (3.8, "O1"), (5.0, "O1"), (5.8, "O4"), (9.0, "O4")]],
        counter=[(3.8, 10.0, lambda t: "Uppbyggnad: %d pass" % sum(1 for a in [5.8] if a <= t))],
        captions=[(0, 3.0, "Hörna mot", "Blå slår in, orange försvarar · 40 × 30 m"),
                  (3.0, 3.8, "Rensa med restförsvar kvar", "Två bakom bollen"),
                  (3.8, 5.8, "Första pass ut", "Spela upp från egen zon"),
                  (5.8, 10.0, "Bygg vidare mot mittfältet", "Lugnt, med tre alternativ")],
    )


BYGGARE2 = {
    "ny34": _ny34, "ny35": _ny35, "ny36": _ny36, "ny37": _ny37,
    "ny38": _ny38, "ny39": _ny39, "ny40": _ny40, "ny41": _ny41,
}
