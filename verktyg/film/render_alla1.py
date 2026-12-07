# Alla övningar får film – omgång 1 (prov av mallarna). Texterna följer SvFF:s anvisningar.
import sys
from mallar import *

spel('svb96636', 'o4-spelovning-3-speluppbyggnad-svb96636', ['Spelövning 3', 'Speluppbyggnad'],
     '10 utespelare + 3 MV · Yta 45 × 30 m · Två mål', 'SPELUPPBYGGNAD',
     [('6 mot 6 med målvakt som joker', 'Jokern spelar alltid med laget som har bollen.'),
      ('Skapa passningsvinklar', 'Passningar med ett eller flera tillslag, rätt fart.'),
      ('Bollvinst på motståndarnas halva', 'Då får laget gå direkt på avslut.'),
      ('Avslut och mål', 'Vinner ni bollen på egen halva: spela först till egen MV.')],
     5, 5, mal='2', jokrar=1, seed=11)

duell('svb96620', 'o3-fardighetsovning-2-blockera-skott-svb96620', ['Blockera skott', 'vid avslut'],
      '3 målvakter · Yta 15 × 10 m · Ett mål', 'MÅLVAKTSTRÄNING',
      [('M2 spelar bollen mot Mv1', 'Och följer själv efter bollen.'),
       ('Mv1 kommer nära och blockerar', 'Böj knäna, benen nära, armarna längs kroppen.'),
       ('Byt roller', 'Mv2 blir målvakt, Mv3 utespelare, Mv1 vilar.'),
       ('Igen', 'Stöt bort bollen från målet med en eller båda händerna.')],
      n=1, mal='2små', seed=12)

avslut('svb35765', 'futsal-mottagning-och-avslut-felvand-pivot-svb35765', ['Mottagning och avslut', 'Felvänd pivot'],
       '2 MV + 8 utespelare · Yta 20 × 10 m · Ett mål', 'AVSLUT',
       [('Vingen passar till förste i ledet', 'Som passar vidare till pivoten.'),
        ('Pivoten vänder bort försvararen', 'Mottagning med sulan, täck bollen med kroppen.'),
        ('Avslut', 'Pivoten ställer sig sist i ledet.'),
        ('Nästa från andra vingen', 'Efter tre avslut byter lagen målvakt.')],
       start=(34, 56), passare=(80, 40), vag=[(48, 26), (52, 20)], forsvarare=True, n=3)

lek('svb164776', 'futsal-par-jage-svb164776', ['Par-jage', 'Futsal'],
    'Yta 20 × 20 m · Två jägare håller varandra i händerna', 'LEK',
    [('Två jägare håller varandra i handen', 'De försöker tillsammans ta de övriga.'),
     ('Rör dig mot fria ytor', 'Öka farten och byt riktning för att inte bli tagen.'),
     ('Tagen? Håll i handen och jaga', 'Vid fyra jägare delar de sig i två par.'),
     ('Den som är ensam kvar vinner', 'Anpassa ytan efter ålder och antal.')],
    n=9, kullare=2, egen_boll=False)

stationer('svb48347', 'fardighetsovning-speluppbyggnad-svb48347', ['Färdighetsövning', 'Speluppbyggnad'],
          '2 lag om 7 · Yta 35 × 20 m · MV på kortsidorna', 'SPELUPPBYGGNAD',
          [('Från målvakt till målvakt', 'Alla i laget ska ha haft bollen innan passning till MV.'),
           ('Spela genom och utanför', 'Speldjup framåt, spelbredd och spelvändning bakåt.'),
           ('Passa till målvakten', 'Varierad höjd och lite vid sidan av målvakten.'),
           ('Progression: mot varandra', 'Poäng när bollen gått MV till MV utan att motståndarna rört den.')],
          {'M': (50, 90), '1': (30, 72), '2': (70, 62), '3': (34, 46), '4': (66, 34), '5': (40, 22), 'W': (50, 10)},
          ['M', '1', '2', '3', '4', '5', 'W'], ko=1, folj=False, varv=1)

run(sys.argv)
