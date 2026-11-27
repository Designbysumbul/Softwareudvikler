
import './App.css'

function App() {
  return (
    <main className="page">
      {/* NAVIGATION */}
      <nav className="navigation">
        <a href="#top" className="brand">SSF<span>.</span></a>
        <div className="nav-links">
          <a href="#about">OM MIG</a>
          <a href="#application">ANSØGNING</a>
          <a href="#contact">KONTAKT</a>
        </div>
        <span className="availability">
          <span className="status-dot"></span>
          ÅBEN FOR NYE MULIGHEDER
        </span>
      </nav>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">SOFTWAREUDVIKLING · AI & AUTOMATISERING</p>
          <h1>
            Kreativt mindset.
            <br />
            <span>Udvikler</span>
            <br />
            i udvikling<span className="blue-dot">.</span>
          </h1>
          <p className="hero-description">
            Jeg udforsker software, AI og automatisering for at omsætte idéer til
            praktiske løsninger. Jeg er klar til at være med til at udvikle
            teknologi, der gør hverdagen lettere.
          </p>
          <div className="hero-actions">
            <a href="#application" className="primary-button">LÆS MIN ANSØGNING ↘</a>
            <a
              href="https://portfolio2.designbysumbul.dk/"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              SE MIN PORTFØLJE ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-card">
            <div className="code-header">
              <div className="code-dots"><span></span><span></span><span></span></div>
              <span>udvikler.ts</span>
            </div>
            <div className="code-content">
              <p><span className="code-purple">const</span> udvikler = {'{'}</p>
              <p className="indent"><span className="code-blue">navn</span>: <span className="code-green">'Shabana'</span>,</p>
              <p className="indent"><span className="code-blue">baggrund</span>: <span className="code-green">'Multimediedesigner'</span>,</p>
              <p className="indent"><span className="code-blue">kompetencer</span>: [</p>
              <p className="indent2"><span className="code-green">'HTML, CSS'</span>,</p>
              <p className="indent2"><span className="code-green">'JavaScript'</span>,</p>
              <p className="indent2"><span className="code-green">'TypeScript'</span>,</p>
              <p className="indent2"><span className="code-green">'React'</span>,</p>
              <p className="indent2"><span className="code-green">'Python'</span></p>
              <p className="indent">],</p>
              <p className="indent"><span className="code-blue">ai</span>: <span className="code-green">'Sparringspartner'</span>,</p>
              <p>{'}'}</p>
            </div>
            <div className="code-footer">
              <span>● AI-DREVET</span>
              <span>NYSGERRIG / PRAKTISK</span>
            </div>
          </div>
          <div className="hero-index">01 — INTRODUKTION</div>
        </div>

        <div className="hero-bottom">
          <span>RUL NED FOR AT UDFORSKE</span>
          <span>55°29' N — KOLDING, DANMARK</span>
        </div>
      </section>

      {/* PROFIL */}
      <section className="profile-section" id="about">
        <div className="section-label">
          <span>01 / PROFIL</span>
          <span>LIDT OM MIG</span>
        </div>
        <div className="profile-grid">
          <div>
            <h2>Designforståelse.<br /><span>Teknisk nysgerrighed.</span></h2>
          </div>
          <div className="profile-text">
            <p>
              Jeg er uddannet multimediedesigner med stor interesse for
              softwareudvikling, webteknologier og digital problemløsning.
              Min baggrund kombinerer design, teknisk forståelse og en
              brugerorienteret tilgang.
            </p>
            <p>
              Jeg kan godt lide at udforske nye teknologier, eksperimentere
              med kode og udfordre mig selv til at lære nyt. Nu ønsker jeg
              at gøre denne interesse til næste skridt i min karriere.
            </p>
          </div>
        </div>
      </section>

      {/* KOMPETENCER */}
      <section className="skills-section">
        <div className="section-label">
          <span>02 / VÆRKTØJSKASSE</span>
          <span>TEKNOLOGIER OG KOMPETENCER</span>
        </div>
        <div className="skills-grid">
          <div className="skill-item"><span>01</span><h3>HTML & CSS</h3><p>Webstruktur og styling</p></div>
          <div className="skill-item"><span>02</span><h3>JavaScript</h3><p>Programmering og interaktion</p></div>
          <div className="skill-item"><span>03</span><h3>TypeScript</h3><p>Udvikler løbende mine kompetencer</p></div>
          <div className="skill-item"><span>04</span><h3>React</h3><p>Læring gennem praktiske projekter</p></div>
          <div className="skill-item"><span>05</span><h3>Python</h3><p>Selvstændig læring</p></div>
          <div className="skill-item"><span>06</span><h3>UX / UI</h3><p>Brugerorienterede digitale oplevelser</p></div>
        </div>
      </section>

      {/* ANSØGNING */}
      <section className="application-section" id="application">
        <div className="section-label">
          <span>03 / MIN ANSØGNING</span>
          <span>HVORFOR NORDIC MASKIN & RAIL?</span>
        </div>

        <div className="application-heading">
          <p className="eyebrow">EN PERSONLIG ANSØGNING</p>
          <h2>Kære Nordic Maskin & Rail,</h2>
          <p>
            Jeg vil gerne bidrage med min nysgerrighed, kreativitet og tekniske
            interesse til jeres softwareudvikling.
          </p>
        </div>

        <article className="application-block">
          <span className="section-number">01</span>
          <div>
            <h3>Fra design til udvikling</h3>
            <p>
              Under min uddannelse som multimediedesigner valgte jeg bevidst
              at fokusere på webudvikling, hvor jeg fik praktisk erfaring med
              HTML, CSS og JavaScript samt UX/UI-design og digital problemløsning.
            </p>
            <p>
              Under uddannelsen opdagede jeg en stor interesse for programmering.
              Efter endt uddannelse har jeg fortsat med at udforske området i min
              fritid og selvstændigt udvikle mine kompetencer inden for JavaScript,
              TypeScript og Python. Jeg motiveres af at lære nye teknologier,
              eksperimentere med kode og løbende blive dygtigere.
            </p>
            <p>
              Jeg videreudviklede mine kompetencer under mit praktikforløb hos
              Alflow Scandinavia, hvor jeg arbejdede med webudvikling, funktionalitet
              og brugeroplevelse. Mit hovedprojekt var redesign af Saniflex' website,
              som blev bedømt med karakteren 12.
            </p>
            <p>
              Selvom min hidtidige karriere primært har været inden for digital
              marketing og kommunikation, har interessen for webudvikling hele tiden
              været der. Nu søger jeg en mulighed for at gøre udvikling til en større
              del af mit arbejdsliv.
            </p>
          </div>
        </article>

        <article className="application-block">
          <span className="section-number">02</span>
          <div>
            <h3>Praktisk softwareudvikling med AI</h3>
            <p>
              Det, der især tiltrækker mig ved Nordic Maskin & Rail, er muligheden
              for at udvikle software, der understøtter konkrete arbejdsgange.
              Jeg synes, det er spændende, at I bygger jeres egne systemer og giver
              medarbejderne praktiske værktøjer, der gør hverdagen lettere.
            </p>
            <p>
              Kombinationen af softwareudvikling, AI og automatisering tiltaler mig
              særligt. Jeg vil gerne være med til at omsætte nye idéer og kollegernes
              feedback til brugbare funktioner, integrationer og forbedringer, der
              har en direkte betydning for virksomhedens arbejdsgange.
            </p>
            <p>
              Jeg motiveres også af den tætte kontakt mellem udviklere og de mennesker,
              der bruger løsningerne. At forstå deres behov, afprøve forbedringer og
              se, hvordan løsningerne fungerer i praksis, er en tilgang, jeg finder
              meningsfuld.
            </p>
          </div>
        </article>

        <article className="application-block">
          <span className="section-number">03</span>
          <div>
            <h3>Kreativ tænkning og teknisk problemløsning</h3>
            <p>
              Jeg bidrager med en kombination af kreativ tænkning, teknisk nysgerrighed
              og forståelse for brugerens behov. Jeg bruger aktivt AI som sparringspartner
              i forbindelse med kodning – blandt andet til at forstå kode, undersøge
              mulige løsninger, fejlfinde og forbedre funktionalitet. For mig er det
              vigtigt at forstå, teste og vurdere de løsninger, AI hjælper med at skabe.
            </p>
            <p>
              I min tidligere stilling hos Bixter.Work udviklede jeg en AI-genereret
              brandmaskot og producerede animeret indhold ved hjælp af HeyGen. Det gav
              mig praktisk erfaring med at undersøge, hvordan AI kan understøtte kreative
              arbejdsgange og effektivisere produktionen. Jeg vil gerne overføre den
              nysgerrighed til softwareudvikling, automatisering og integrationer.
            </p>
            <p>
              Min erfaring med HTML, CSS, JavaScript, WordPress og UX/UI giver mig et
              fundament inden for webudvikling, mens jeg fortsat opbygger mine kompetencer
              i TypeScript, React og Python. Jeg interesserer mig også for teknisk
              fejlfinding og PC-hardware. Jeg er motiveret for at lære jeres systemer
              at kende, samarbejde tæt med brugerne og udvikle mig gennem faglig sparring
              med jeres eksterne udvikler.
            </p>
          </div>
        </article>

        {/* AFSLUTNING */}
        <div className="closing">
          <p className="eyebrow">NÆSTE KAPITEL</p>
          <h2>Lad os udvikle noget brugbart.</h2>
          <p>
            Jeg vil sætte stor pris på muligheden for at udvikle mig som
            softwareudvikler hos Nordic Maskin & Rail og blive en del af et team,
            hvor jeg både kan bidrage, lære og styrke mine tekniske kompetencer.
            Jeg ser frem til at arbejde med AI, forbedre eksisterende software og
            være med til at skabe løsninger, der hjælper kollegerne i hverdagen.
          </p>
          <p>
            Jeg ved, at jeg stadig har meget at lære, men netop det ser jeg som en
            af mine største drivkræfter. Jeg kommer med nysgerrighed, engagement og
            en stærk vilje til at udvikle mig, og jeg er klar til at lægge den indsats,
            der skal til for at blive en værdifuld del af teamet.
          </p>
          <p>
            For mig er stillingen mere end en mulighed for at arbejde med kode.
            Det er en mulighed for at gøre en oprigtig interesse til en karriere,
            bidrage med mit eget perspektiv og være med til at udvikle teknologi,
            der skaber værdi i praksis.
          </p>
          <p>Jeg ser frem til muligheden for at uddybe, hvordan jeg kan bidrage til jeres team.</p>
          <p className="signature">
            Med venlig hilsen,<br />
            <strong>Shabana Sumbul Samey Foss</strong>
          </p>
          <p className="cv-note">
            Mit CV er vedhæftet og indeholder flere oplysninger om min erfaring,
            uddannelse og mine kompetencer.
          </p>
        </div>
      </section>

      {/* KONTAKT */}
      <footer className="contact-section" id="contact">
        <div>
          <p className="eyebrow">LAD OS TALE SAMMEN</p>
          <h2>Skal vi løse noget sammen?</h2>
          <p>Jeg vil meget gerne høre fra jer.</p>
        </div>
        <div className="contact-links">
          <a href="mailto:shabanasumbul1@hotmail.com">E-MAIL ↗</a>
          <a href="tel:+4520167590">TELEFON ↗</a>
          <a href="https://portfolio2.designbysumbul.dk/" target="_blank" rel="noopener noreferrer">PORTFØLJE ↗</a>
          <a href="https://www.linkedin.com/in/shabana-samey-foss-6a9132172/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
        </div>
        <div className="footer-bottom">
          <span>SHABANA SUMBUL SAMEY FOSS</span>
          <span>DESIGNET OG UDVIKLET MED NYSGERRIGHED.</span>
          <span>2026</span>
        </div>
      </footer>
    </main>
  )
}

export default App
