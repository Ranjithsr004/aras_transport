import { Seo } from '@/components/seo/Seo'
import { LegalLayout } from '@/components/layout/LegalLayout'
import { siteConfig } from '@/config/site'

const { legal } = siteConfig

export function DatenschutzPage() {
  return (
    <>
      <Seo
        title="Datenschutzerklärung – ARAS Transport und Umzüge"
        description="Informationen zur Verarbeitung personenbezogener Daten bei ARAS Transport und Umzüge. Die Datenschutzerklärung ist ein Entwurf mit Platzhaltern und muss rechtlich geprüft werden."
        path="/datenschutz"
      />

      <LegalLayout
        eyebrow="Rechtliches"
        title="Datenschutzerklärung"
        intro="Informationen darüber, welche personenbezogenen Daten beim Besuch dieser Website und bei einer Anfrage verarbeitet werden."
        updated={legal.updated}
      >
        <section>
          <h2>1. Verantwortlicher</h2>
          <p>
            Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          </p>
          <p>
            <strong>{legal.companyName}</strong>
            <br />
            {legal.street}
            <br />
            {legal.city}
            <br />
            {legal.country}
          </p>
          <p>
            Telefon: {legal.phone}
            <br />
            E-Mail: {legal.email}
          </p>
          <p className="legal-note">
            Platzhalter: Firmenname, Anschrift und Kontaktdaten müssen vor der
            Veröffentlichung durch die tatsächlichen Angaben ersetzt werden.
          </p>

          <h3>Datenschutzbeauftragte:r</h3>
          <p>{legal.dpo}</p>
          <p>
            Sofern keine gesetzliche Pflicht zur Benennung einer
            Datenschutzbeauftragten oder eines Datenschutzbeauftragten besteht,
            ist dieser Abschnitt zu entfernen.
          </p>
        </section>

        <section>
          <h2>2. Allgemeine Hinweise</h2>
          <p>
            Wir verarbeiten personenbezogene Daten nur, soweit dies zur
            Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte
            und Leistungen erforderlich ist. Die Verarbeitung erfolgt auf
            Grundlage der Datenschutz-Grundverordnung (DSGVO) und der
            einschlägigen nationalen Datenschutzgesetze.
          </p>
          <p>
            Diese Website verwendet derzeit keine Analyse- oder
            Marketing-Cookies und bindet keine externen Tracking-Dienste ein.
            Schriftarten werden lokal von unserem Server geladen; es findet
            keine Verbindung zu Servern von Google Fonts statt.
          </p>
        </section>

        <section>
          <h2>3. Hosting und Server-Logfiles</h2>
          <p>
            Beim Aufruf dieser Website werden durch den Hosting-Anbieter
            automatisch Informationen in Server-Logfiles gespeichert. Dies sind
            insbesondere:
          </p>
          <ul>
            <li>IP-Adresse des anfragenden Endgeräts</li>
            <li>Datum und Uhrzeit der Anfrage</li>
            <li>aufgerufene Seite bzw. Datei</li>
            <li>Browsertyp und Betriebssystem</li>
            <li>Referrer-URL</li>
          </ul>
          <p>
            Die Verarbeitung erfolgt zur Sicherstellung eines störungsfreien
            Betriebs, zur Fehleranalyse und zur Abwehr von Angriffen. Rechtsgrundlage
            ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im
            sicheren und stabilen Betrieb der Website.
          </p>
          <p>
            Hosting-Anbieter, Serverstandort, Speicherdauer der Logfiles und
            gegebenenfalls ein Vertrag zur Auftragsverarbeitung sind vor der
            Veröffentlichung zu ergänzen:
          </p>
          <p className="legal-note">{legal.hosting}</p>
        </section>

        <section>
          <h2>4. Kontaktformular</h2>
          <p>
            Wenn Sie uns über das Kontaktformular eine Anfrage senden, verarbeiten
            wir die von Ihnen angegebenen Daten zur Bearbeitung Ihrer Anfrage und
            zur Vorbereitung eines Angebots. Dazu gehören:
          </p>
          <ul>
            <li>Vor- und Nachname</li>
            <li>E-Mail-Adresse</li>
            <li>gegebenenfalls Telefonnummer</li>
            <li>gewünschte Leistung</li>
            <li>Abhol- und Zielort</li>
            <li>gegebenenfalls gewünschter Termin</li>
            <li>Ihre Nachricht</li>
          </ul>
          <p>
            Pflichtfelder sind im Formular gekennzeichnet. Die Angabe weiterer
            Daten erfolgt freiwillig. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
            DSGVO, sofern die Anfrage auf den Abschluss oder die Durchführung
            eines Vertrags gerichtet ist, im Übrigen Art. 6 Abs. 1 lit. f DSGVO
            auf Basis unseres berechtigten Interesses an der Beantwortung von
            Anfragen.
          </p>
          <p>
            Die Daten werden gelöscht, sobald sie für die Bearbeitung der
            Anfrage nicht mehr erforderlich sind und keine gesetzlichen
            Aufbewahrungspflichten entgegenstehen. Sofern ein Vertrag
            zustande kommt, gelten die gesetzlichen Aufbewahrungsfristen.
          </p>
          <p>
            Empfänger der Formulardaten ist der für den Versand konfigurierte
            Formular-Endpunkt bzw. der jeweilige Hosting- oder
            E-Mail-Dienstleister. Vor der Veröffentlichung ist zu dokumentieren,
            wohin die Daten übermittelt werden und ob eine
            Auftragsverarbeitung erforderlich ist.
          </p>
          <p className="legal-note">
            Aktueller technischer Stand: Es ist kein Formular-Endpunkt
            konfiguriert. In diesem Fall werden die eingegebenen Daten nicht an
            einen Server übermittelt, sondern verbleiben im Browser und werden
            nicht gespeichert. Sobald ein Endpunkt über
            <strong> VITE_CONTACT_ENDPOINT</strong> konfiguriert ist, werden die
            Daten an diesen Endpunkt übertragen. Die Datenschutzerklärung ist
            dann entsprechend anzupassen.
          </p>
        </section>

        <section>
          <h2>5. Kontakt per E-Mail oder Telefon</h2>
          <p>
            Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir
            die von Ihnen mitgeteilten Daten zur Beantwortung Ihrer Anfrage.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO bzw. Art. 6 Abs. 1
            lit. f DSGVO. Die Daten werden gelöscht, sobald die Anfrage
            abschließend bearbeitet ist und keine gesetzlichen
            Aufbewahrungspflichten bestehen.
          </p>
        </section>

        <section>
          <h2>6. Cookies und lokale Speicherung</h2>
          <p>
            Diese Website setzt derzeit keine Cookies zu Analyse-, Werbe- oder
            Profilierungszwecken ein. Es werden keine entsprechenden Dienste
            geladen. Sollten künftig Cookies oder vergleichbare Technologien
            eingesetzt werden, ist vorab eine Einwilligung einzuholen, sofern
            dies gesetzlich erforderlich ist, und diese Erklärung zu ergänzen.
          </p>
        </section>

        <section>
          <h2>7. SSL-/TLS-Verschlüsselung</h2>
          <p>
            Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der
            Übertragung vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung. Eine
            verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile
            des Browsers von „http://“ auf „https://“ wechselt und am
            Schloss-Symbol. Bei aktivierter Verschlüsselung können Daten, die
            Sie an uns übermitteln, nicht von Dritten mitgelesen werden.
          </p>
        </section>

        <section>
          <h2>8. Ihre Rechte</h2>
          <p>Sie haben nach der DSGVO insbesondere folgende Rechte:</p>
          <ul>
            <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
            <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
            <li>Recht auf Löschung (Art. 17 DSGVO)</li>
            <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruchsrecht gegen die Verarbeitung (Art. 21 DSGVO)</li>
            <li>
              Recht auf Widerruf einer erteilten Einwilligung mit Wirkung für
              die Zukunft (Art. 7 Abs. 3 DSGVO)
            </li>
          </ul>
          <p>
            Zur Ausübung Ihrer Rechte können Sie sich jederzeit an die oben
            genannten Kontaktdaten wenden. Außerdem haben Sie das Recht, sich bei
            einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO).
            Zuständig ist in der Regel die Aufsichtsbehörde des Bundeslandes, in
            dem das Unternehmen seinen Sitz hat.
          </p>
          <p className="legal-note">
            Platzhalter: Die zuständige Aufsichtsbehörde ist nach Festlegung des
            Unternehmenssitzes zu ergänzen.
          </p>
        </section>

        <section>
          <h2>9. Aktualität dieser Erklärung</h2>
          <p>
            Diese Datenschutzerklärung ist ein Entwurf und muss an die
            tatsächlichen Verarbeitungsvorgänge, den Hosting-Anbieter und die
            eingesetzten Dienste angepasst werden. Sie wird bei Änderungen der
            Website oder der Rechtslage aktualisiert.
          </p>
          <p>
            Stand: {legal.updated}
          </p>
          <p className="legal-note">
            Wichtiger Hinweis: Diese Datenschutzerklärung ersetzt keine
            individuelle rechtliche Prüfung. Vor der Veröffentlichung sollte sie
            von einer fachkundigen Person geprüft und an die tatsächlichen
            Gegebenheiten angepasst werden.
          </p>
        </section>
      </LegalLayout>
    </>
  )
}
