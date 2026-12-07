# Handgjorda SvFF-filmer, omgång 6 – följer SvFF:s bild och anvisningar.
from hand_bas import *
GUL = YEL; FMV = WHITE   # futsal: gult och blått lag, målvakter i vitt

# ============ svb34246 Futsal – Förhindra speluppbyggnad med högt försvarsspel ============
# Anfallande lag: 3 utespelare på egen planhalva, pivoten på motståndarnas halva. Försvarande lag: 3 högt på motståndarnas
# halva, den fjärde markerar pivoten. Målvakten rullar ut. De tre ska förhindra passning till pivoten; vid erövring avslut.
d = Drill(); d.p('mb', 'MV', FMV, (50, 96)); d.p('mg', 'MV', FMV, (50, 4))
team(d, 'b', B, [(30, 76), (70, 76), (50, 60), (50, 26)], ['', '', '', 'P']); team(d, 'g', GUL, [(36, 62), (64, 62), (50, 50), (50, 32)], [''] * 4)
b = d.newball(rec(d, 'mb', 0))
d.mv('b0', 0.2, 1.2, (28, 80)); t = d.pas(b, 0.5, rec(d, 'b0', 1.4), 0.9)                                                  # utrullning
d.mv('g0', t - 0.7, t + 0.4, (32, 72)); d.mv('g2', t - 0.7, t + 0.4, (42, 58)); d.mv('g1', t - 0.7, t + 0.4, (58, 62))   # press + täck passningen till pivoten
d.mv('b3', t - 0.4, t + 0.8, (40, 28)); d.mv('g3', t - 0.4, t + 0.8, (42, 34))                                        # fjärde försvararen följer pivoten
d.mv('b2', t, t + 0.8, (54, 66)); t = d.pas(b, t + 0.4, rec(d, 'b2', t + 1.2))
d.mv('g2', t - 0.8, t + 0.2, (52, 60)); d.mv('g0', t - 0.8, t + 0.4, (40, 66)); d.mv('g1', t - 0.8, t + 0.4, (64, 68))
d.mv('b1', t - 0.6, t + 0.6, (72, 82)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0))
d.mv('g1', t - 0.8, t + 0.2, (70, 74)); tw = win(d, b, 'g1', 'b1', t + 0.6, 0.5)                                     # erövring
d.mv('g2', tw - 0.4, tw + 0.6, (58, 78)); t = d.pas(b, tw + 0.2, rec(d, 'g2', tw + 0.9)); d.mv('b2', tw, t + 0.2, (54, 74))
tg = shoot(d, b, t + 0.2, (44, 101)); d.mv('mb', t, tg, (47, 96)); hide(d, b, tg + 0.3)
fp = [(0, 'Målvakten rullar ut på egen planhalva', 'Pivoten väntar på motståndarnas planhalva.'),
      (1.4, 'Tre försvarare högt – förhindra passningen till pivoten', 'Den fjärde markerar pivoten.'),
      (2.6, 'Avstånd och samarbete', 'Pressteknik – flytta med bollen.'),
      (tw - 0.2, 'Erövrat – kom till avslut', 'Försvarsspelarnas utgångspositioner avgör.')]
finish(d, 'svb34246', 'futsal-forhindra-speluppbyggnad-med-hogt-forsvarsspel-u13-v2-svb34246', ['Futsal – Förhindra speluppbyggnad', 'Med högt försvarsspel · U13+'], '2 målvakter, 8 utespelare · Plan 40 × 20 m · 2 mål', fp, 'FÖRHINDRA SPELUPPBYGGNAD',
       [('box', 22, 0, 78, 100), ('line', [(22, 50), (78, 50)])], [lab(tw, tw + 1.0, (82, 70), 'ERÖVRAD'), lab(tg, tg + 1.2, (36, 92), 'MÅL')])
C[-1]['goals'] = [(50, 0), (50, 100)]; C[-1]['keep_goals'] = True

# ============ svb35791 Futsal – Speluppbyggnad med formation 3-1 ============
# 3 mot 3 plus en spelare som alltid spelar med det bollhållande laget. Poäng om laget efter 5 passningar tar sig över
# motståndarnas kortsida med bollen under kontroll.
d = Drill(); BX = (18, 4, 82, 96)
team(d, 'b', B, [(30, 82), (70, 80), (50, 40)], [''] * 3); team(d, 'g', GUL, [(38, 62), (62, 60), (50, 24)], [''] * 3); d.p('j', 'J', WHITE, (50, 70))
b = d.newball(rec(d, 'b0', 0)); cnt = []
t = d.pas(b, 0.4, rec(d, 'j', 1.2)); cnt.append(t); d.mv('g0', 0.6, t + 0.2, (46, 66))
d.mv('b1', t - 0.6, t + 0.4, (74, 64)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0)); cnt.append(t); d.mv('g1', t - 0.6, t + 0.3, (68, 56))   # 2 mot 1 på kanten
d.mv('b0', t - 1.0, t + 0.3, (40, 54)); t = d.pas(b, t + 0.2, rec(d, 'b0', t + 1.0)); cnt.append(t)                    # kantspelaren tar central position
d.mv('b2', t - 0.8, t + 0.2, (30, 34)); d.mv('g2', t - 0.6, t + 0.4, (38, 30)); d.mv('j', t - 0.8, t + 0.3, (60, 46))  # dummy run + rotation
t = d.pas(b, t + 0.2, rec(d, 'j', t + 0.9)); cnt.append(t)
d.mv('b1', t - 0.8, t + 0.3, (70, 34)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0)); cnt.append(t)                   # spelvändning
d.mv('g1', t - 0.6, t + 0.6, (64, 26)); t = drive(d, b, 'b1', t + 0.1, (74, 2), 14); tp = t                           # över kortsidan
fp = [(0, '3 mot 3 plus en joker', 'Jokern spelar alltid med det bollhållande laget.'),
      (1.4, 'Skapa 2 mot 1-situationer', 'Rotera – kantspelarna tar centrala positioner.'),
      (cnt[2], 'Dummy runs öppnar för spelvändning', ''),
      (cnt[4], 'Fem passningar – över kortsidan', 'Med bollen under kontroll: poäng.')]
finish(d, 'svb35791', 'futsal-speluppbyggnad-med-formation-3-1-u13-v2-svb35791', ['Futsal – Speluppbyggnad 3-1', 'U13+'], '7 spelare · Plan 14 × 20 m · Västar och koner', fp, 'SPELUPPBYGGNAD',
       [('box', *BX)], counter(cnt, (88, 50), '') + [lab(tp, tp + 1.4, (50, 12), '+1 POÄNG')])

# ============ svb140456 Futsal – En mot en mot mål ============
# Två led. Målvakten kastar/rullar till anfallaren; samtidigt springer en försvarare ut. 1 mot 1 + MV. Vinner försvararen
# eller räddar målvakten ska de ställa om och driva bollen över halva plan. Byt uppgift.
d = Drill(); d.p('mv', 'MV', FMV, (50, 5))
for k in range(3): d.p(f'a{k}', '', B, (26, 84 + 6 * k))
for k in range(3): d.p(f'f{k}', '', GUL, (74, 84 + 6 * k))
b = d.newball(rec(d, 'mv', 0))
d.mv('a0', 0.3, 1.5, (32, 62)); t = d.pas(b, 0.4, rec(d, 'a0', 1.5), 1.1); d.mv('f0', 0.4, 1.6, (60, 44))               # försvararen springer ut
t = drive(d, b, 'a0', t + 0.1, (40, 46), 12); d.mv('f0', t - 1.0, t, (48, 40))
t = drive(d, b, 'a0', t, (32, 32), 12); d.mv('f0', t - 0.9, t, (40, 32))                                               # fint och riktningsförändring
tc = d.pas(b, t + 0.1, rec(d, 'mv', t + 0.6), 0.5); d.mv('mv', t - 0.3, tc, (44, 6)); tc = catch(d, b, tc, 'mv', 0.5)  # MV fångar
d.mv('f0', tc - 0.6, tc + 0.6, (62, 30)); t = d.pas(b, tc + 0.1, rec(d, 'f0', tc + 1.0), 0.9)                           # kontring
t = drive(d, b, 'f0', t + 0.1, (66, 56), 14); d.mv('a0', tc, t, (56, 50)); tk = t; hide(d, b, t + 0.4)
d.mv('a0', tk, tk + 2.0, (74, 96)); d.mv('f0', tk, tk + 2.0, (26, 96))                                                  # byt led
for k in (1, 2): d.mv(f'a{k}', tk + 0.2, tk + 1.0, (26, 84 + 6 * (k - 1))); d.mv(f'f{k}', tk + 0.2, tk + 1.0, (74, 84 + 6 * (k - 1)))
b2 = d.newball((200, 200)); T2 = tk + 0.6; show(d, b2, T2, rec(d, 'mv', T2)); d.mv('mv', tk, T2, (50, 5))
d.mv('a1', T2 + 1.0, T2 + 2.2, (34, 60)); t = d.pas(b2, T2 + 1.1, rec(d, 'a1', T2 + 2.2), 1.1); d.mv('f1', T2 + 1.1, T2 + 2.3, (58, 46))
t = drive(d, b2, 'a1', t + 0.1, (52, 42), 12); d.mv('f1', t - 1.0, t, (50, 36))
t = drive(d, b2, 'a1', t, (62, 26), 14); d.mv('f1', t - 0.8, t, (54, 32))
tg = shoot(d, b2, t + 0.1, (56, -1)); d.mv('mv', t - 0.2, tg, (50, 5)); hide(d, b2, tg + 0.3)
fp = [(0, 'Målvakten rullar till anfallaren', 'Samtidigt springer försvararen ut: 1 mot 1 + MV.'),
      (1.6, 'Attackera bollen med sulan', 'Fart, tempoväxling och riktningsförändring.'),
      (tc - 0.4, 'Räddning – ställ om', 'Driv bollen över halva plan.'),
      (T2 + 0.6, 'Byt uppgift', 'Utmana, finta och dribbla för att komma till avslut.')]
finish(d, 'svb140456', 'futsal-en-mot-en-mot-mal-u9-v2-svb140456', ['Futsal – En mot en mot mål', 'U9+'], 'Spelare i två led · Yta 15 × 12 m · 1 mål', fp, 'KOMMA TILL AVSLUT',
       [('box', 12, 0, 88, 100), ('line', [(12, 50), (88, 50)])],
       [lab(tc - 0.4, tc + 0.8, (66, 8), 'FÅNGAD'), lab(tk - 0.6, tk + 0.8, (80, 54), 'ÖVER MITTEN'), lab(tg, tg + 1.2, (70, 8), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb140459 Futsal – Spel mot två mål ============
# 3 mot 3 med två mål på varje sida. Titta upp och välj det mål som är bäst att göra mål i. Ta tillbaka bollen direkt.
d = Drill(); BX = (10, 6, 90, 94)
team(d, 'b', B, [(28, 76), (72, 76), (50, 58)], [''] * 3); team(d, 'g', GUL, [(32, 40), (66, 40), (50, 26)], [''] * 3)
b = d.newball(rec(d, 'b0', 0))
d.mv('g0', 0.4, 1.4, (32, 60)); t = d.pas(b, 0.4, rec(d, 'b2', 1.2)); d.mv('g2', 0.6, t + 0.4, (36, 44))              # gult flyttar mot vänster mål
d.mv('b1', t - 0.6, t + 0.6, (74, 52)); t = d.pas(b, t + 0.2, rec(d, 'b1', t + 1.0)); d.mv('g1', t - 0.6, t + 0.6, (72, 34))   # vänd på spelet
t = drive(d, b, 'b1', t + 0.1, (82, 26), 12); d.mv('g1', t - 1.0, t, (66, 24))                                         # förbi
tg = d.pas(b, t + 0.1, (70, 4), 0.6); hide(d, b, tg + 0.3)                                                                  # mål i högra målet
b2 = d.newball((200, 200)); T2 = tg + 0.6; show(d, b2, T2, rec(d, 'g2', T2))
d.mv('b2', tg, T2 + 0.6, (40, 40)); d.mv('g0', tg, T2 + 0.4, (24, 48)); t = d.pas(b2, T2 + 0.2, rec(d, 'g0', T2 + 1.0))
d.mv('b0', t - 1.0, t + 0.2, (30, 58)); t = drive(d, b2, 'g0', t + 0.1, (18, 70), 12); d.mv('b0', t - 1.0, t, (22, 74))
d.mv('g2', t - 1.2, t, (34, 78)); t = d.pas(b2, t + 0.1, rec(d, 'g2', t + 0.8)); tg2 = d.pas(b2, t + 0.1, (30, 96), 0.5); hide(d, b2, tg2 + 0.3)
fp = [(0, 'Spel 3 mot 3 mot två mål', 'Titta upp – vilket mål är bäst att göra mål i?'),
      (1.4, 'Vänd på spelet', 'Passera motståndarna genom att driva, finta eller passa.'),
      (T2, 'Gult anfaller mot de nedre målen', 'Ta tillbaka bollen direkt om ni blir av med den.'),
      (tg2 - 1.4, 'Variant: byt spelriktning', 'Planen blir bredare och kortare.')]
finish(d, 'svb140459', 'futsal-spel-mot-tva-mal-u9-u12-v2-svb140459', ['Futsal – Spel mot två mål', 'U9–U12'], 'Ca 6 spelare · Yta 15 × 12 m · Fyra små mål', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('ugoal', 30, 6, 'up'), ('ugoal', 70, 6, 'up'), ('ugoal', 30, 94, 'down'), ('ugoal', 70, 94, 'down')],
       [lab(tg, tg + 1.2, (86, 12), 'MÅL'), lab(tg2, tg2 + 1.2, (14, 88), 'MÅL')])

# ============ svb140060 Futsal – Ta bollen ============
# Tre zoner A, B (större) och C. Anfallarna hämtar var sin boll i zon A och driver in i zon B. Försvararna ska erövra
# bollarna i B och driva in dem i C. Inga passningar. Ta tid tills alla bollar är i zon C. Byt uppgifter.
d = Drill(); BX = (12, 4, 88, 96); ZA, ZC = 22, 78
XS = [24, 42, 58, 76]
for k, x in enumerate(XS): d.p(f'a{k}', '', B, (x, 16)); d.p(f'f{k}', '', GUL, (x + (4 if k % 2 else -4), 56))
balls = [d.newball((x, 12)) for x in XS]
ends = []; holders = []
for k, (x, bb) in enumerate(zip(XS, balls)):
    t0 = 0.3 + 0.3 * k; sx = 6 if k % 2 else -6
    d.mv(f'a{k}', t0, t0 + 0.4, (x, 14)); t = drive(d, bb, f'a{k}', t0 + 0.4, (x + sx, 42), 16)                         # hämta och driv in i B
    d.mv(f'f{k}', t - 1.0, t, (x + sx * 4 / 3, 48))
    t = drive(d, bb, f'a{k}', t, (x + sx * 0.8 + 4, 50), 10); d.mv(f'f{k}', t - 0.6, t, (x + sx + 6, 54))
    tw = win(d, bb, f'f{k}', f'a{k}', t + 0.2 + 0.2 * k, 0.3)                                                            # bryt mellan tillslagen
    t = drive(d, bb, f'f{k}', tw + 0.1, (x, 86), 16); d.mv(f'a{k}', tw, t, (x + 2, 64)); ends.append(t)
    d.mv(f'a{k}', t, t + 1.4, (x, 16))                                                                                  # hämta ny boll i A
b5 = d.newball((200, 200)); T2 = ends[0] + 1.4; show(d, b5, T2, (24, 12)); t = drive(d, b5, 'a0', T2 + 0.1, (22, 40), 16)
d.mv('f1', t - 1.4, t, (28, 46)); t = drive(d, b5, 'a0', t, (30, 50), 10); tw = win(d, b5, 'f1', 'a0', t + 0.2, 0.3); t = drive(d, b5, 'f1', tw + 0.1, (32, 88), 16)
TE = max(13.4, t + 0.3)
for k, (x, bb) in enumerate(zip(XS, balls)):
    if k != 1: d.mv(f'f{k}', TE, TE + 0.6, (x, 90)); d.carry(bb, f'f{k}', TE, TE + 0.6)                                # bollarna stannar i zon C
d.mv('f1', TE, TE + 0.6, (30, 91)); d.carry(b5, 'f1', TE, TE + 0.6)
fp = [(0, 'Hämta bollen i zon A – driv in i zon B', 'Inga passningar.'),
      (2.4, 'Försvararen bryter mellan tillslagen', 'Kom nära. Bollhållaren skyddar med kroppen och sulan.'),
      (ends[0] - 0.4, 'Driv in den erövrade bollen i zon C', 'Var alert på omställningen.'),
      (T2, 'Ny boll från zon A', 'Ta tid tills alla bollar är i zon C – byt uppgifter.')]
finish(d, 'svb140060', 'futsal-ta-bollen-u11-u15-v2-svb140060', ['Futsal – Ta bollen', 'U11–U15'], '8 spelare · Yta 20 × 12 m · Tre zoner', fp, 'ÅTERERÖVRING',
       [('box', *BX), ('line', [(12, ZA), (88, ZA)]), ('line', [(12, ZC), (88, ZC)]), ('text', 6, 13, 'A'), ('text', 6, 50, 'B'), ('text', 6, 87, 'C')],
       countup(1.0, 15, (94, 50), 1.0))

# ============ svb69880 Futsal – Avslut vid övertalighet ============
# Tre led vid mittlinjen. 1) MV rullar till spelare 1 i mitten som tar bollen framåt och avslutar. 2) Nästa boll till
# spelare 2 på en kant; 2 och 3 anfaller mot spelare 1 (2 mot 1). 3) Ensamme försvararen går av; sista bollen till en
# spelare först i valfritt led – tre anfaller mot två.
d = Drill(); d.p('mv', 'MV', FMV, (50, 6)); d.p('mb', 'MV', FMV, (66, 2))
d.p('m0', '1', B, (50, 90)); d.p('m1', '', B, (50, 96)); d.p('l0', '3', B, (18, 90)); d.p('l1', '', B, (18, 96)); d.p('r0', '2', B, (82, 90)); d.p('r1', '', B, (82, 96))
b = d.newball(rec(d, 'mb', 0))
d.mv('m0', 0.3, 1.4, (50, 80)); t = d.pas(b, 0.4, rec(d, 'm0', 1.6), 1.2); t = drive(d, b, 'm0', t + 0.1, (48, 40), 16)   # 1: framåt och avslut
tg = shoot(d, b, t + 0.1, (44, -1)); d.mv('mv', t - 0.2, tg, (47, 6)); hide(d, b, tg + 0.3)
d.mv('m0', tg, tg + 1.0, (50, 46))                                                                                         # spelare 1 blir försvarare
b2 = d.newball((200, 200)); show(d, b2, tg, rec(d, 'mb', tg))
d.mv('r0', tg, tg + 1.2, (78, 74)); t = d.pas(b2, tg + 0.1, rec(d, 'r0', tg + 1.3), 1.2); d.mv('l0', tg + 0.2, t + 0.8, (24, 60))
t = drive(d, b2, 'r0', t + 0.1, (70, 48), 16); d.mv('l0', t - 1.0, t, (28, 40)); d.mv('m0', t - 1.0, t, (54, 36))           # 2 mot 1 – spelbredd
t = d.pas(b2, t + 0.1, rec(d, 'l0', t + 0.8)); tg2 = shoot(d, b2, t + 0.1, (40, -1)); d.mv('mv', t - 0.2, tg2, (44, 6)); hide(d, b2, tg2 + 0.3)
d.mv('m0', tg2, tg2 + 1.6, (96, 40)); d.mv('l0', tg2, tg2 + 1.0, (36, 40)); d.mv('r0', tg2, tg2 + 1.0, (64, 42))           # 1 går av – 2 och 3 försvarar
b3 = d.newball((200, 200)); show(d, b3, tg2, rec(d, 'mb', tg2))
d.mv('m1', tg2, tg2 + 1.2, (50, 80)); t = d.pas(b3, tg2 + 0.1, rec(d, 'm1', tg2 + 1.3), 1.2); d.mv('l1', tg2 + 0.4, t + 0.6, (22, 70)); d.mv('r1', tg2 + 0.4, t + 0.6, (78, 70))
t = drive(d, b3, 'm1', t + 0.1, (50, 54), 16); d.mv('l1', t - 1.0, t, (24, 44)); d.mv('r1', t - 1.0, t, (76, 46)); d.mv('l0', t - 0.8, t, (42, 46))
d.mv('r0', t - 0.8, t + 0.6, (70, 36)); t = d.pas(b3, t + 0.1, rec(d, 'l1', t + 0.8)); d.mv('l0', t - 0.6, t + 0.2, (32, 36))   # in centralt – sedan 2 mot 1 på kanten
d.mv('m1', t - 0.6, t + 0.4, (40, 26)); t = d.pas(b3, t + 0.1, rec(d, 'm1', t + 0.8)); tg3 = shoot(d, b3, t + 0.1, (56, -1)); d.mv('mv', t - 0.2, tg3, (52, 6)); hide(d, b3, tg3 + 0.3)
fp = [(0, '1: Spelare 1 tar bollen framåt', 'Attackera bollen med sulan – full fart framåt.'),
      (tg, '2: Två anfaller mot spelare 1', 'Använd spelbredd och fart. Försvararen styr mot kanten.'),
      (tg2, '3: Tre mot två', 'Få in bollen centralt – skapa 2 mot 1 på en kant.'),
      (tg3 - 1.0, 'Målvakten kommunicerar och styr', 'Och räddar de avslut som kommer.')]
finish(d, 'svb69880', 'futsal-avslut-vid-overtalighet-u13-v2-svb69880', ['Futsal – Avslut vid övertalighet', 'U13+'], '1–2 målvakter, minst 6 utespelare · Plan 20 × 20 m · 1 mål', fp, 'KOMMA TILL AVSLUT',
       [('box', 8, 0, 92, 100)], [lab(tg, tg + 1.2, (32, 8), 'MÅL'), lab(tg2, tg2 + 1.2, (26, 8), 'MÅL'), lab(tg3, tg3 + 1.2, (70, 8), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb140091 Futsal – En mot en med fart mot två mål ============
# Ett mål i hörnet av ena kortsidan, ett mitt på långsidan. Anfallare och försvarare i varsitt hörn. Tränaren passar till
# anfallaren – då får försvararen starta. Anfallaren driver in bollen i något av målen. Vid brytning driver den nya
# anfallaren bollen över motsatt kortsida. Byt uppgift.
d = Drill(); BX = (20, 4, 80, 96); d.p('t', 'T', T_COL, (50, 99))
for k in range(3): d.p(f'a{k}', '', B, (24 - 3 * k, 90 + 3 * k))
for k in range(3): d.p(f'f{k}', '', GUL, (76 + 3 * k, 90 + 3 * k))
b = d.newball(rec(d, 't', 0))
d.mv('a0', 0.3, 1.0, (28, 84)); t = d.pas(b, 0.4, rec(d, 'a0', 1.2), 0.8)
d.mv('f0', t - 0.6, t + 0.8, (60, 66)); t = drive(d, b, 'a0', t + 0.1, (40, 60), 14)                                    # attackera med fart
d.mv('f0', t - 0.8, t, (52, 54)); t = drive(d, b, 'a0', t, (36, 46), 12); d.mv('f0', t - 0.8, t, (46, 44))              # fint – ur balans
t = drive(d, b, 'a0', t, (62, 40), 14); d.mv('f0', t - 0.9, t, (54, 46)); t = drive(d, b, 'a0', t, (80, 50), 14); tg = t    # in i målet på långsidan
hide(d, b, tg + 0.4); d.mv('a0', tg, tg + 2.2, (82, 96)); d.mv('f0', tg, tg + 2.2, (18, 96))                               # byt uppgift
for k in (1, 2): d.mv(f'a{k}', tg + 0.2, tg + 1.0, (24 - 3 * (k - 1), 90 + 3 * (k - 1))); d.mv(f'f{k}', tg + 0.2, tg + 1.0, (76 + 3 * (k - 1), 90 + 3 * (k - 1)))
b2 = d.newball((200, 200)); T2 = tg + 0.8; show(d, b2, T2, rec(d, 't', T2))
d.mv('a1', T2 + 0.1, T2 + 0.8, (28, 84)); t = d.pas(b2, T2 + 0.2, rec(d, 'a1', T2 + 1.0), 0.8)
d.mv('f1', t - 0.6, t + 0.8, (56, 66)); t = drive(d, b2, 'a1', t + 0.1, (38, 62), 14); d.mv('f1', t - 0.8, t, (44, 60))  # press – fartminskning
tw = win(d, b2, 'f1', 'a1', t + 0.3, 0.3); t = drive(d, b2, 'f1', tw + 0.1, (40, 30), 14); d.mv('a1', tw, t, (46, 38))
t = drive(d, b2, 'f1', t, (36, 2), 14); d.mv('a1', t - 1.4, t, (44, 12))                                                    # över motsatt kortsida
fp = [(0, 'Tränaren passar – försvararen får starta', 'Attackera bollen med sulan, ta fart i mottagningen.'),
      (1.4, 'Fint och fart förbi försvararen', 'Driv in bollen i något av de två målen.'),
      (tg + 0.4, 'Byt uppgift efter avslutat anfall', 'Försvararen pressar snabbt och styr åt ett håll.'),
      (tw - 0.2, 'Brytning – över motsatt kortsida', 'Snabb omställning för båda spelarna.')]
finish(d, 'svb140091', 'futsal-en-mot-en-med-fart-mot-tva-mal-u9-v2-svb140091', ['Futsal – En mot en med fart', 'Mot två mål · U9+'], 'Spelare i två led · Yta 15 × 10 m · Två mål', fp, 'KOMMA TILL AVSLUT',
       [('box', *BX), ('ugoal', 32, 4, 'up'), ('smallgoal', 80, 50)],
       [lab(tg, tg + 1.2, (90, 40), 'MÅL'), lab(tw, tw + 1.0, (28, 58), 'BRYTNING'), lab(t - 0.4, t + 1.0, (54, 8), 'ÖVER LINJEN')])

# ============ svb140282 Futsal – Attackera med sulan och skjut ============
# Två led. Det ena ledet passar upp bollen till det andra; mottagaren möter och attackerar bollen med sulan och skjuter.
# Spelarna byter led. Målvakterna byts efter 3–4 avslut.
d = Drill(); d.p('mv', 'MV', FMV, (50, 5)); d.p('m2', 'MV', FMV, (86, 4))
for k in range(3): d.p(f'p{k}', '', B, (76, 74 + 7 * k))
for k in range(3): d.p(f's{k}', '', GUL, (30, 74 + 7 * k))
tgs = []; t0 = 0.3
for k in range(3):
    bb = d.newball(rec(d, f'p{k}', 0)) if k == 0 else d.newball((200, 200))
    if k: show(d, bb, t0, rec(d, f'p{k}', t0))
    d.mv(f's{k}', t0 + 0.2, t0 + 1.4, (36, 44)); t = d.pas(bb, t0 + 0.3, rec(d, f's{k}', t0 + 1.5), 1.2)              # pass upp – möt bollen
    t = drive(d, bb, f's{k}', t + 0.05, (40, 38), 8)                                                                  # attackera med sulan
    gx = [58, 40, 60][k]; tg = shoot(d, bb, t + 0.05, (gx, -1)); d.mv('mv', t - 0.2, tg, (gx - (4 if gx > 50 else -4), 6) if k != 1 else (46, 7))
    if k == 1: tg = catch(d, bb, tg, 'mv', 0.3)
    hide(d, bb, tg + 0.3); tgs.append(tg)
    d.mv(f's{k}', tg, tg + 1.8, (86, 74 + 7 * k)); d.mv(f'p{k}', t0 + 0.6, t0 + 2.0, (20, 74 + 7 * k))                 # byt led
    t0 = tg - 0.5
d.mv('mv', tgs[-1] + 0.2, tgs[-1] + 1.6, (86, 4)); d.mv('m2', tgs[-1] + 0.2, tgs[-1] + 1.6, (50, 5))
fp = [(0, 'Passa upp bollen till andra ledet', 'Mottagaren möter bollen.'),
      (1.6, 'Attackera bollen med sulan – skjut', 'Balans och stödjefoten bredvid bollen.'),
      (tgs[0] + 0.2, 'Byt led', 'Skjut med foten längst från en tänkt försvarare.'),
      (tgs[-1] + 0.2, 'Målvakterna byts efter 3–4 avslut', 'Grundställning, kom ut och skär av vinkeln.')]
finish(d, 'svb140282', 'futsal-attackera-med-sulan-och-skjut-u9-v2-svb140282', ['Futsal – Attackera med sulan', 'Och skjut · U9+'], '2 målvakter, 8–10 utespelare · Yta 15 × 20 m · 1 mål', fp, 'KOMMA TILL AVSLUT',
       [('box', 16, 0, 84, 100)], [lab(tgs[0], tgs[0] + 1.0, (72, 10), 'MÅL'), lab(tgs[1] - 0.3, tgs[1] + 0.8, (30, 10), 'RÄDDAD'), lab(tgs[2], tgs[2] + 1.0, (72, 10), 'MÅL')])
C[-1]['goals'] = [(50, 0)]; C[-1]['keep_goals'] = True

# ============ svb140288 Futsal – Speluppbyggnad vid högt försvarsspel ============
# 4 + målvakt mot 3. Utkast längs marken till valfri medspelare, även i målzonen. 1 poäng efter 5 passningar och passning
# till medspelaren i målzonen. Vid brytning: avsluta inom 5 sekunder. Byt uppgift efter 10 anfall.
d = Drill(); BX = (26, 4, 74, 96); ZY = 20
d.p('mv', 'MV', FMV, (50, 94)); team(d, 'g', GUL, [(32, 74), (68, 72), (50, 54), (54, 12)], [''] * 4)
team(d, 'b', B, [(40, 64), (60, 62), (50, 40)], [''] * 3)
b = d.newball(rec(d, 'mv', 0)); cnt = []
d.mv('g1', 0.2, 1.0, (70, 78)); t = d.pas(b, 0.4, rec(d, 'g1', 1.2)); cnt.append(t); d.mv('b1', 0.6, t + 0.4, (64, 70))
d.mv('g2', t - 0.8, t + 0.3, (44, 56)); t = d.pas(b, t + 0.2, rec(d, 'g2', t + 0.9)); cnt.append(t); d.mv('b2', t - 0.6, t + 0.4, (46, 46))   # dummy run skapar yta
d.mv('g0', t - 0.6, t + 0.3, (30, 66)); t = d.pas(b, t + 0.2, rec(d, 'g0', t + 0.9)); cnt.append(t); d.mv('b0', t - 0.6, t + 0.4, (36, 60))
t = d.pas(b, t + 0.2, rec(d, 'mv', t + 0.9)); cnt.append(t)
d.mv('g1', t - 0.8, t + 0.3, (68, 62)); t = d.pas(b, t + 0.2, rec(d, 'g1', t + 0.9)); cnt.append(t)
d.mv('g3', t - 0.8, t + 0.3, (62, 12)); t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.1), 1.0); tp = t                      # till målzonen
T2 = tp + 0.8; hide(d, b, T2 - 0.2); b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'mv', T2))
for p, q in (('g0', (32, 74)), ('g1', (68, 72)), ('g2', (50, 54)), ('g3', (54, 12)), ('b0', (40, 64)), ('b1', (60, 62)), ('b2', (50, 40))): d.mv(p, tp, T2, q)
t = d.pas(b2, T2 + 0.2, rec(d, 'g0', T2 + 1.0)); d.mv('b0', t - 0.6, t + 0.2, (36, 68))
tw = win(d, b2, 'b0', 'g0', t + 0.5, 0.4)                                                                                # brytning – 5 sekunder
d.mv('b2', tw - 0.4, tw + 0.6, (54, 76)); t = d.pas(b2, tw + 0.2, rec(d, 'b2', tw + 0.8)); tg = shoot(d, b2, t + 0.2, (56, 101)); d.mv('mv', t - 0.4, tg, (53, 94)); hide(d, b2, tg + 0.3)
fp = [(0, '4 + målvakt mot 3', 'Utkast längs marken till valfri medspelare.'),
      (1.2, 'Håll spelbredd – gör dig spelbar', 'Dummy runs skapar yta. Ta emot med sulan.'),
      (cnt[4] - 0.4, 'Rättvänd: hitta spelaren i målzonen', 'Fem passningar + passning in: 1 poäng.'),
      (tw - 0.2, 'Brytning: avsluta inom 5 sekunder', 'Byt uppgift efter 10 anfall.')]
finish(d, 'svb140288', 'futsal-speluppbyggnad-vid-hogt-forsvarsspel-u13-u15-v2-svb140288', ['Futsal – Speluppbyggnad', 'Vid högt försvarsspel · U13–U15'], '1 målvakt, 7 utespelare · Plan 12 × 20 m · Målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(26, ZY), (74, ZY)]), ('ugoal', 50, 97, 'down')],
       counter(cnt, (84, 50), '') + [lab(tp, tp + 1.2, (50, 26), '+1 POÄNG')] + countdown(tw, 3, (66, 50), 0.6) + [lab(tg, tg + 1.2, (50, 86), 'MÅL')])

# ============ svb164624 Futsal – Speluppbyggnad 3-1 vid högt försvarsspel ============
# 4 + MV mot 3. Spela upp bollen till pivoten i målzonen eller driv in den i målzonen: poäng. Försvarande lag tar bollen
# och täcker passningen till pivoten; vid brytning avslut inom 5 sekunder.
d = Drill(); BX = (20, 4, 80, 96); ZY = 22
d.p('mv', 'MV', FMV, (50, 94)); team(d, 'g', GUL, [(30, 74), (70, 74), (50, 62), (50, 14)], ['', '', '', 'P'])
team(d, 'b', B, [(38, 60), (62, 60), (50, 34)], [''] * 3)
b = d.newball(rec(d, 'mv', 0))
d.mv('g0', 0.2, 1.0, (26, 78)); t = d.pas(b, 0.4, rec(d, 'g0', 1.2)); d.mv('b0', 0.6, t + 0.4, (32, 68))
d.mv('g2', t - 0.8, t + 0.2, (36, 50)); d.mv('b2', t - 0.4, t + 0.6, (40, 40)); t = d.pas(b, t + 0.2, rec(d, 'g2', t + 0.9))   # rotation
d.mv('g0', t - 0.8, t + 0.4, (46, 64)); d.mv('b0', t - 0.6, t + 0.4, (40, 54))
d.mv('g3', t - 0.8, t + 0.3, (60, 14)); t = d.pas(b, t + 0.2, rec(d, 'g3', t + 1.1), 1.0); tp = t                      # passning till pivoten
d.mv('b2', tp - 0.8, tp + 0.4, (56, 28))
T2 = tp + 0.8; hide(d, b, T2 - 0.2); b2 = d.newball((200, 200)); show(d, b2, T2, rec(d, 'mv', T2))
for p, q in (('g0', (30, 74)), ('g1', (70, 74)), ('g2', (50, 62)), ('g3', (50, 14)), ('b0', (38, 60)), ('b1', (62, 60)), ('b2', (50, 34))): d.mv(p, tp, T2, q)
t = d.pas(b2, T2 + 0.2, rec(d, 'g1', T2 + 1.0)); d.mv('b1', t - 0.6, t + 0.4, (66, 66)); d.mv('b2', t - 0.6, t + 0.4, (56, 22))   # täck pivoten
t = drive(d, b2, 'g1', t + 0.1, (74, 40), 14); d.mv('b1', t - 1.0, t, (68, 46)); t = drive(d, b2, 'g1', t, (70, 18), 14); tp2 = t   # driv in i målzonen
T3 = tp2 + 1.6; hide(d, b2, T3 - 0.2); b3 = d.newball((200, 200)); show(d, b3, T3, rec(d, 'mv', T3))
for p, q in (('g1', (70, 74)), ('b1', (62, 60)), ('b2', (50, 34))): d.mv(p, tp2, T3, q)
t = d.pas(b3, T3 + 0.2, rec(d, 'g2', T3 + 1.0)); d.mv('b2', t - 0.8, t + 0.2, (50, 54)); tw = win(d, b3, 'b2', 'g2', t + 0.4, 0.4)   # brytning
d.mv('b1', tw - 0.4, tw + 0.6, (60, 78)); t = d.pas(b3, tw + 0.2, rec(d, 'b1', tw + 0.8)); tg = shoot(d, b3, t + 0.2, (44, 101)); d.mv('mv', t - 0.4, tg, (46, 94)); hide(d, b3, tg + 0.3)
fp = [(0, '4 + målvakt mot 3', 'Målvakten rullar ut till valfri spelare.'),
      (1.2, 'Rotationer och dummy runs', 'Hitta pivoten med en passning: poäng.'),
      (T2, 'Eller driv in bollen i målzonen', 'Försvararna täcker passningen till pivoten.'),
      (tw - 0.2, 'Brytning: avsluta inom 5 sekunder', 'Ställ snabbt om. Byt uppgift efter en stund.')]
finish(d, 'svb164624', 'futsal-speluppbyggnad-med-formation-3-1-vid-hogt-forsvarsspel-u16-v2-svb164624', ['Futsal – Speluppbyggnad 3-1', 'Vid högt försvarsspel · U16+'], '7 spelare + MV · Yta 25 × 20 m · Målzon', fp, 'SPELUPPBYGGNAD',
       [('box', *BX), ('line', [(20, ZY), (80, ZY)]), ('ugoal', 50, 97, 'down')],
       [lab(tp, tp + 1.2, (50, 28), '+1 POÄNG'), lab(tp2, tp2 + 1.2, (50, 28), '+1 POÄNG')] + countdown(tw, 3, (30, 50), 0.6) + [lab(tg, tg + 1.2, (50, 86), 'MÅL')])

if __name__ == "__main__": render(C, sys.argv)
