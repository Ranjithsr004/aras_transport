import { Seo } from '@/components/seo/Seo'
import { LegalLayout } from '@/components/layout/LegalLayout'
import { siteConfig } from '@/config/site'

const { legal, contact } = siteConfig

export function ImpressumPage() {
  return (
    <>
      <Seo
        title="Impressum – ARAS Transport und Umzüge"
        description="Impressum und Anbieterkennzeichnung von ARAS Transport und Umzüge. Die rechtlichen Angaben sind derzeit Platzhalter und müssen vor einer Veröffentlichung ergänzt werden."
        path="/impressum"
      />

      <LegalLayout
        eyebrow="Rechtliches"
        title="Impressum"
        intro="Anbieterkennzeichnung und rechtliche Angaben zu ARAS Transport und Umzüge. Die mit Platzhaltern markierten Angaben sind vor der Veröffentlichung zu vervollständigen."
        updated={legal.updated}
      >
        <section>
          <h2>Angaben gemäß § 5 DDG</h2>
          <p>
            <strong>{legal.companyName}</strong>
            <br />
            {legal.street}
            <br />
            {legal.city}
            <br />
            {legal.country}
          </p>

          <h3>Vertreten durch</h3>
          <p>{legal.owner}</p>

          <h3>Kontakt</h3>
          <p>
            Telefon: {legal.phone}
            <br />
            E-Mail: {legal.email}
          </p>

          <p className="legal-note">
            Hinweis: Firmenname, Anschrift, Vertretungsberechtigte sowie
            Kontaktdaten sind derzeit Platzhalter. Diese Angaben müssen durch
            die tatsächlichen Daten des Unternehmens ersetzt werden, bevor die
            Website veröffentlicht wird.
          </p>
        </section>

        <section>
          <h2>Registereintrag und Umsatzsteuer-ID</h2>
          <p>
            Handelsregister: {legal.register}
            <br />
            Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legal.vatId}
          </p>
          <p>
            Sofern kein Handelsregistereintrag oder keine
            Umsatzsteuer-Identifikationsnummer vorhanden ist, sind die
            entsprechenden Angaben zu entfernen. Die konkrete rechtliche
            Verpflichtung ist vor der Veröffentlichung zu prüfen.
          </p>
        </section>

        <section>
          <h2>Verantwortlich für den Inhalt</h2>
          <p>
            Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 18
            Abs. 2 MStV:
          </p>
          <p>{legal.responsible}</p>
          <p className="legal-note">
            Platzhalter: Name und Anschrift der verantwortlichen Person sind zu
            ergänzen, sofern die Website entsprechende Inhalte enthält.
          </p>
        </section>

        <section>
          <h2>Verbraucherstreitbeilegung</h2>
          <p>
            Angaben zur Teilnahme an einem Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle sowie gegebenenfalls bestehende
            Informationspflichten sind vor der Veröffentlichung rechtlich zu
            prüfen und zu ergänzen.
          </p>
          <p className="legal-note">
            Platzhalter: Hier ist die tatsächliche Bereitschaft bzw.
            Verpflichtung des Unternehmens zur Teilnahme an
            Streitbeilegungsverfahren einzutragen.
          </p>
        </section>

        <section>
          <h2>Haftung für Inhalte</h2>
          <p>
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für
            die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können
            wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir für
            eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder
            gespeicherte fremde Informationen zu überwachen oder nach Umständen
            zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
            Informationen nach den allgemeinen Gesetzen bleiben hiervon
            unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt der
            Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden
            von entsprechenden Rechtsverletzungen entfernen wir diese Inhalte
            unverzüglich.
          </p>
        </section>

        <section>
          <h2>Haftung für Links</h2>
          <p>
            Unser Angebot enthält gegebenenfalls Links zu externen Websites
            Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können
            wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die
            Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
            Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden
            zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft.
            Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
            erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten
            Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung
            nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen entfernen
            wir solche Links unverzüglich.
          </p>
        </section>

        <section>
          <h2>Urheberrecht</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
            diesen Seiten unterliegen dem deutschen Urheberrecht. Die
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
            Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht
            kommerziellen Gebrauch gestattet.
          </p>
          <p>
            Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt
            wurden, werden die Urheberrechte Dritter beachtet. Insbesondere
            werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie
            trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten
            wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
            Rechtsverletzungen entfernen wir solche Inhalte unverzüglich.
          </p>
          <p>
            Bildnachweis: Die auf dieser Website verwendeten Fotografien wurden
            vom Auftraggeber bereitgestellt. Die Rechte zur Nutzung sind vor der
            Veröffentlichung zu prüfen und zu dokumentieren.
          </p>
        </section>

        <section>
          <h2>Kontakt für rechtliche Anliegen</h2>
          <p>
            Bei Fragen zu diesen rechtlichen Angaben erreichen Sie uns unter
            den oben genannten Kontaktdaten.
          </p>
          <p className="legal-note">
            Platzhalter: Telefonnummer und E-Mail-Adresse müssen vor der
            Veröffentlichung durch die tatsächlichen Kontaktdaten ersetzt
            werden. Aktuell hinterlegt: Telefon {contact.phone.value}, E-Mail{' '}
            {contact.email.value}.
          </p>
        </section>
      </LegalLayout>
    </>
  )
}
