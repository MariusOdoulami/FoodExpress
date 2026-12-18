import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Legal() {
  return (
    <>
      <PageHeader
        title="Mentions Légales"
        subtitle="Informations légales relatives à l’éditeur et à l’hébergement du site."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Cette page est en cours de préparation.
        </p>
      </Container>
    </>
  )
}
