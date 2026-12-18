import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Une question, une suggestion ? Écrivez-nous, nous vous répondrons rapidement."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Le formulaire de contact sera disponible dans une prochaine étape.
        </p>
      </Container>
    </>
  )
}
