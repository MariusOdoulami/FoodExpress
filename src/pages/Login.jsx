import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Login() {
  return (
    <>
      <PageHeader
        title="Connexion"
        subtitle="Accédez à votre espace client pour suivre vos commandes."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          L’authentification et l’espace client arrivent dans une prochaine étape.
        </p>
      </Container>
    </>
  )
}
