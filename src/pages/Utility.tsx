import { Breadcrumbs } from '../core/routing/Breadcrumbs'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { Gable } from '../components/Gable'
import { Cta } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)

export function Privacy() {
  const notice = usePrivacyNotice(allForms)
  return (
    <>
      <header className="border-b border-ink/10 bg-paper-2">
        <div className="container-x py-10 sm:py-14">
          <Breadcrumbs className="text-sm text-ink-soft" linkClassName="underline underline-offset-4 hover:text-ink" />
          <h1 className="mt-5 text-[clamp(2rem,6.4vw,4rem)] text-ink">{notice.title}</h1>
        </div>
      </header>
      <div className="container-x py-12 sm:py-16">
        <PrivacyNotice
          forms={allForms}
          className="max-w-3xl space-y-4 text-lg text-ink-soft"
          headingClassName="mt-10 font-display text-3xl font-bold text-ink"
          listClassName="list-disc space-y-1 pl-6"
          linkClassName="link"
        />
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-lake text-paper">
      <Gable className="pointer-events-none absolute -right-24 -bottom-10 h-[28rem] w-[40rem] text-lake-2" strokeWidth={1.2} />
      <div className="container-x relative py-24 sm:py-36">
        <p className="eyebrow text-glow-light">Virhe 404</p>
        <h1 className="mt-3 max-w-2xl text-[clamp(2.4rem,6vw,4.6rem)] text-paper">Tämä polku ei vie rantaan</h1>
        <p className="mt-4 max-w-xl text-lg text-paper/85">Hakemaasi sivua ei löytynyt. Ehkä etsit saunavuoroja, vuokrausta tai yhteystietoja?</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Cta to="/" variant="glow">
            Etusivulle
          </Cta>
          <Cta to="/saunavuorot" variant="ghost-light" arrow={false}>
            Saunavuorot
          </Cta>
          <Cta to="/yhteystiedot" variant="ghost-light" arrow={false}>
            Yhteystiedot
          </Cta>
        </div>
      </div>
    </section>
  )
}
