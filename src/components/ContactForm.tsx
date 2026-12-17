/**
 * The club's inquiry form: sauna booking, membership application or a question. The topic can be
 * preselected with ?aihe=vuokraus|jasenyys|muu (links from the rental and membership pages).
 * Demo builds send and store nothing ("Demoversio – viestiä ei lähetetty.").
 */
import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { EmailLink } from '../core/media/links'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { site } from '../core/runtime'
import { contactSpec, TOPICS } from '../forms'

const RENTERS = contactSpec.fields.find((f) => f.name === 'vuokraaja')!.options!.map((o) => o.value)

const input =
  'mt-1.5 block w-full rounded-md border border-ink/30 bg-white px-3.5 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgb(27_18_12/0.06)] transition-colors placeholder:text-ink-soft/70 hover:border-ink/50 focus:border-ice-deep focus:outline-3 focus:outline-offset-1 focus:outline-ice/50 aria-[invalid=true]:border-ember'

const HINTS: Record<string, string> = {
  ajankohta: 'Esimerkiksi ”la 14.2. klo 15–20”. Vuokraus on mahdollista yleisten saunavuorojen ulkopuolella.',
  osoite: 'Seura tarvitsee jäsenhakemukseen nimen, osoitteen ja sähköpostiosoitteen.',
  puhelin: 'Vapaaehtoinen. Helpottaa, jos varauksesta on kysyttävää.',
}

function Label({ field }: { field: FieldSpec }) {
  return (
    <>
      {field.label}
      {field.required ? (
        <span className="text-ember" aria-hidden="true">
          {' '}
          *
        </span>
      ) : (
        <span className="font-normal text-ink-soft"> (vapaaehtoinen)</span>
      )}
    </>
  )
}

function Field({ form, field }: { form: FormController; field: FieldSpec }) {
  const error = <FieldError form={form} name={field.name} className="mt-1.5 text-sm font-semibold text-ember" />
  const hint = HINTS[field.name]
  if (field.type === 'radio') {
    const isTopic = field.name === 'aihe'
    return (
      <fieldset className={isTopic ? 'sm:col-span-2' : 'sm:col-span-2'}>
        <legend className="font-display text-xl font-semibold text-ink">
          <Label field={field} />
        </legend>
        <div className={`mt-3 grid gap-2.5 ${field.options!.length > 3 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
          {field.options!.map((o) => (
            <label
              key={o.value}
              className="flex min-h-12 items-center gap-3 rounded-md border border-ink/20 bg-white px-4 py-3 transition-colors hover:border-ink/45 has-checked:border-ember has-checked:bg-ember/[0.06] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ice-deep"
            >
              <input {...form.option(field.name, o.value)} className="size-4.5 accent-ember" />
              <span className="leading-snug">{o.label}</span>
            </label>
          ))}
        </div>
        {error}
      </fieldset>
    )
  }
  const wide = field.type === 'textarea' || field.name === 'osoite' || field.name === 'ajankohta'
  const hintId = hint ? `${form.ids[field.name]}-hint` : undefined
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={form.ids[field.name]} className="font-semibold text-ink">
        <Label field={field} />
      </label>
      {hint && (
        <p id={hintId} className="mt-0.5 text-sm text-ink-soft">
          {hint}
        </p>
      )}
      {field.type === 'textarea' ? (
        <textarea {...form.input(field.name)} rows={5} className={input} aria-describedby={describedBy(form, field.name, hintId)} />
      ) : (
        <input {...form.input(field.name)} className={input} aria-describedby={describedBy(form, field.name, hintId)} />
      )}
      {error}
    </div>
  )
}

/** Keeps the error message reference that useForm adds, plus the hint. */
function describedBy(form: FormController, name: string, hintId?: string) {
  const fromForm = (form.input(name) as { 'aria-describedby'?: string })['aria-describedby']
  return [hintId, fromForm].filter(Boolean).join(' ') || undefined
}

export function ContactForm() {
  const form = useForm(contactSpec)
  const [params] = useSearchParams()
  const preset = params.get('aihe')
  const renter = params.get('vuokraaja')
  const { setValue } = form

  // Preselection from the link the visitor came with (client-only: the URL query is not prerendered).
  useEffect(() => {
    if (preset && TOPICS.some((t) => t.value === preset)) setValue('aihe', preset)
    if (preset === 'vuokraus' && renter && RENTERS.includes(renter)) setValue('vuokraaja', renter)
    // Re-run only when the query changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, renter])

  return (
    <form {...form.formProps} className="grid gap-6 sm:grid-cols-2" aria-labelledby="lomake-otsikko">
      <ErrorSummary
        form={form}
        className="rounded-md border-2 border-ember bg-white p-4 text-ink sm:col-span-2 [&_a]:font-semibold [&_a]:text-ember [&_a]:underline [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="text-sm text-ink-soft sm:col-span-2">
        Tähdellä (<span className="text-ember">*</span>) merkityt kentät ovat pakollisia.
      </p>
      {form.visibleFields.map((field) => (
        <Field key={field.name} form={form} field={field} />
      ))}
      <Honeypot form={form} />
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button {...form.submitProps} className="btn btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä viesti'}
        </button>
        <p className="text-sm text-ink-soft">
          Voit myös lähettää viestin suoraan:{' '}
          <EmailLink email={site.business.email} location="form" className="link break-all">
            {site.business.email}
          </EmailLink>
        </p>
      </div>
      <FormStatusMessage form={form} className="rounded-md bg-ice-50 p-4 font-semibold text-ink empty:hidden sm:col-span-2" />
    </form>
  )
}
