import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="404 — Page introuvable"
        subtitle="La page que vous recherchez n’existe pas ou a été déplacée."
      />
      <Container className="py-12 lg:py-16">
        <Button to="/" icon="arrowRight">
          Retour à l’accueil
        </Button>
      </Container>
    </>
  )
}
