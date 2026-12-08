import { surface } from "./theme-layout"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Divider from "@mui/material/Divider"
import Link from "@mui/material/Link"
import Typography from "@mui/material/Typography"
import { Article, Heading, Paragraph } from "./primitives"

export function Home() {
  return (
    <Article title={"Ľudový generátor vzorov. A\u00a0obchod."}>
      <Paragraph>
        Folklór a ľudový ornament roky upadal do zabudnutia. Dnes sa však vracia. Ľudo ho prináša do
        digitálneho prostredia a spája prvky generatívneho dizajnu a ľudovej ornamentiky. Ľudová tvorivosť
        prišla na internety. <em>Tadá!</em>
      </Paragraph>
      <Paragraph>
        Najprv tvoríš, potom kupuješ. Ak chceš, samozrejme. Každopádne, tvorenie je zadarmo. Ľudo je tvorivý
        tvor.
      </Paragraph>
      <Box sx={surface.centeredAction}>
        <Button href="/sk/select-product" size="large" variant="contained">
          Tvoriť
        </Button>
      </Box>
    </Article>
  )
}

export function Styleguide() {
  return (
    <Article title="Trošku o značke a štýle">
      <Paragraph>
        Na tejto stránke si môžeš omrknúť minimanuál k značke Ľudotvor. Čo to je za nápad, prečo logo vyzerá
        ako vyzerá a tak. Sú tu ukázané aj jednotlivé komponenty aplikácie, takže možno ide skôr o kratučký{" "}
        <em>styleguide</em>. Žiadna veda.
      </Paragraph>

      <Heading>Prečo Ľudotvor?</Heading>
      <Paragraph>
        Názov značky Ľudotvor v sebe skrýva viac významových rovín. Prvá rovina odkazuje na ľud, ľudovosť v
        zmysle folklórneho dedičstva. Spája sa so slovom „tvor“, čiže živá bytosť a zároveň základ slova
        tvoriť, tvorivý. Spojenie sa snaží ukázať, že každý človek môže byť kreatívny, a v duchu historických
        reálií vytvárať niečo pekné. Druhý plán názvu značí výzvu alebo zvolanie: „Ľudo, tvor!“ Použitím
        vlastného mena prináša osobný rozmer, odkazuje na personalizáciu, ktorú umožňuje generátor. Hoci bola
        kedysi typická pre ľudovú tvorbu anonymita, súčasná doba je dobou individualizmu. Názov tak zostáva
        niekde na pomedzí, snaží sa reagovať na aktuálne trendy, ale nechce sa vzdať tradície. Ideu
        názvoslovia najlepšie vystihujú dve krátke vety, ktoré predstavujú motto značky: „Ľudo, tvor! A ľud
        tvoril.“
      </Paragraph>

      <Divider />

      <Heading>Logo</Heading>
      <Paragraph>
        Logo je poskladané z písmen Ľ, U, D a O. Pretože to aj je <strong>Ľudo</strong>. A ešte jeden mäkčeň
        navyše, nech žije de te ne le a ľu. Ak si niečo kúpiš, Ľudo je veselý. Ak si kúpiš za veľa dukátov,
        Ľudo čumí. Ak si nič nekúpiš, Ľudo je smutný.
        <Box component="img" src="/ludotvor/ludotvor-logo.svg" alt="Ľudotvor" sx={surface.brandLockup} />
      </Paragraph>

      <Divider />

      <Heading>Tlačidlá</Heading>
      <Paragraph>
        <Button variant="contained">Dôležité tlačidlo</Button>
        <br />
        <Button variant="outlined" color="inherit">
          Také bežné tlačidlo
        </Button>
        <br />
        <Button href="#" variant="outlined">
          Pomocné tlačidlo
        </Button>
        <br />
        <Button variant="contained" color="success">
          Úspešné tlačidlo
        </Button>
        <br />
      </Paragraph>

      <Divider />

      <Heading>Typografia</Heading>
      <Paragraph>
        Toto je odstavec textu. Má svoju špecifickú šírku, používa písmo Georgia, ak nie je dostupné tak Times
        New Roman alebo ak aj to nie je dostupné, tak nejaké systémové serifové písmo.
        <br />
        <br />
        <Typography component="span" variant="h1">
          Hlavný nadpis
        </Typography>
        <br />
        <br />
        <Typography component="span" variant="h2">
          Vedľajší nadpis
        </Typography>
        <br />
        <br />
        Čo sa týka písma nadpisov a kontroliek, napríklad tlačidiel, používam Merriweather v rezoch normal a
        bold.
        <br />
        <br />
        <Typography component="span">
          {`A​‌B​‌C​‌Ć​‌Č​‌D​‌Đ​‌E​‌F​‌G​‌H​‌I​‌J​‌K​‌L​‌M​‌N​‌O​‌P​‌Q​‌R​‌S​‌Š​‌T​‌U​‌V​‌W​‌X​‌Y​‌Z​‌Ž​‌a​‌b​‌c​‌č​‌ć​‌d​‌đ​‌e​‌f​‌g​‌h​‌i​‌j​‌k​‌l​‌m​‌n​‌o​‌p​‌q​‌r​‌s​‌š​‌t​‌u​‌v​‌w​‌x​‌y​‌z​‌ž​‌Ă​‌Â​‌Ê​‌Ô​‌Ơ​‌Ư​‌ă​‌â​‌ê​‌ô​‌ơ​‌ư​‌1​‌2​‌3​‌4​‌5​‌6​‌7​‌8​‌9​‌0​‌‘​‌?​‌’​‌“​‌!​‌”​‌(​‌%​‌)​‌[​‌#​‌]​‌{​‌@​‌}​‌/​‌&​‌<​‌-​‌+​‌÷​‌×​‌=​‌>​‌®​‌©​‌$​‌€​‌£​‌¥​‌¢​‌:​‌;​‌,​‌.​‌*`}
        </Typography>
        <br />
        <br />
        <Typography component="span" sx={surface.strong}>
          {`A​‌B​‌C​‌Ć​‌Č​‌D​‌Đ​‌E​‌F​‌G​‌H​‌I​‌J​‌K​‌L​‌M​‌N​‌O​‌P​‌Q​‌R​‌S​‌Š​‌T​‌U​‌V​‌W​‌X​‌Y​‌Z​‌Ž​‌a​‌b​‌c​‌č​‌ć​‌d​‌đ​‌e​‌f​‌g​‌h​‌i​‌j​‌k​‌l​‌m​‌n​‌o​‌p​‌q​‌r​‌s​‌š​‌t​‌u​‌v​‌w​‌x​‌y​‌z​‌ž​‌Ă​‌Â​‌Ê​‌Ô​‌Ơ​‌Ư​‌ă​‌â​‌ê​‌ô​‌ơ​‌ư​‌1​‌2​‌3​‌4​‌5​‌6​‌7​‌8​‌9​‌0​‌‘​‌?​‌’​‌“​‌!​‌”​‌(​‌%​‌)​‌[​‌#​‌]​‌{​‌@​‌}​‌/​‌&​‌<​‌-​‌+​‌÷​‌×​‌=​‌>​‌®​‌©​‌$​‌€​‌£​‌¥​‌¢​‌:​‌;​‌,​‌.​‌*`}
        </Typography>
      </Paragraph>

      <Divider />

      <Heading>Hypertexty internety</Heading>
      <Paragraph>
        Odkazy v texte vyzerajú ako tento <Link href="#">odkaz</Link>.
      </Paragraph>

      <Divider />

      <Heading>Ostatné</Heading>
      <Paragraph>
        Používa sa aj zopár iných vecí, ale to už nie je podstatné. Keď sa hora rozvíjala, hojája, mamka dcéru
        zapletala, čuhája...
      </Paragraph>
    </Article>
  )
}
