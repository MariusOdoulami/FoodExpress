import './App.css'

function Nav(){
  return(
    <nav className="flex text-xl lg:flex-row lg:justify-between lg:items-center md:h-16 md:shadow-[0_4px_10px_grey] lg:w-100% lg-block  lg:font-serif">
      <div>
        <p className="md:text-orange-500 md:text-xl font-bold md:ml-10">FoodExpress</p>
      </div>
      <div className="text-lg ">
        <a  className="md:mr-2  lg:mr-10 lg:hover:text-orange-500 lg:cursor-pointer lg:hover:underline">Accueil</a>
        <a  className="md:mr-2  lg:mr-10 lg:hover:text-orange-500 lg:cursor-pointer lg:hover:underline">Menu</a>
        <a  className="md:mr-2  lg:mr-10 lg:hover:text-orange-500 lg:cursor-pointer lg:hover:underline">A propos</a>
        <a  className="md:mr-2  lg:mr-10 lg:hover:text-orange-500 lg:cursor-pointer lg:hover:underline">Contact</a>
      </div>
      <div>
        <img src="" alt="Panier" className="lg:mr-4"/>
      </div>
  </nav>
);
}

function Accueil(){
  return(
    <section className="lg:flex  lg:pt-15">
      <div className=" lg:w-1/2 lg:pl-20  lg:h-1/2">
	<button className="lg:border-1 lg:p-2 lg:bg-orange-100 lg:rounded-full lg:text-sm lg:border-orange-100">LIVRAISON EN 30 MIN</button>
	<p className="lg:font-serif lg:font-bold lg:mt-10 lg:mb-8" id="savourez">Savourez la <strong className="lg:text-orange-500">rapidité</strong>, sans compromis</p>
	<p className="lg:font-sans lg:mb-10">Découvrez une sélection de plats délicieux, préparés avec des ingrédients frais et livrés chauds directement à votre porte. L"expérience culinaire express que vous attendiez.</p>
	<button className="lg:border-1 lg:p-2 lg:bg-orange-500 lg:rounded-full lg:text-sm lg:border-amber-500 lg:cursor-pointer">Commander maintenant →</button>
	<button className="lg:border-1 lg:p-2 lg:bg-orange-500 lg:rounded-full lg:text-sm lg:border-amber-500 lg:ml-10 lg:cursor-pointer">Voir le menu</button>
      </div>

      <div className=" lg:w-1/2 lg:pl-20 ">
	<div className=" lg:flex lg:w-4/5 lg:aspect-square lg:border-1 lg:rounded-full lg:bg-[url('assets/chine.jpg')] lg:bg-cover lg:items-end lg:justify-start">
	  <div className="lg:w-1/5 lg:border-transparent lg:shadow-lg lg:border-1 lg:rounded-sm  lg:text-center lg:bg-white lg:ml-22 lg:p-2">
	    <p class>4.95</p>
	    <p>Avis client</p>
	  </div>
	</div>
      </div>
    </section>
  );
}

function Plat(){
  return(
    <div>
      <p className="lg:font-serif lg:text-3xl lg:font-bold lg:text-center lg:pt-10">Nos Plats Populaires</p>
      <p className="lg:my-8 lg:text-center">Des classiques revisités aux créations originales, trouvez la plat parfait pour combler votre faim en un instant.</p>
      <section  className="flex lg:flex-row lg:justify-center lg:items-center lg:gap-x-10">
        <button className="lg:border-1 lg:px-2 lg:py-2 lg:bg-orange-500 lg:rounded-lg lg:text-sm lg:border-amber-500 lg:cursor-pointer">Tous</button>
        <button className="lg:border-1 lg:px-2 lg:py-2 lg:bg-orange-500 lg:rounded-lg lg:text-sm lg:border-amber-500 lg:cursor-pointer">Burgers</button>
        <button className="lg:border-1 lg:px-2 lg:py-2 lg:bg-orange-500 lg:rounded-lg lg:text-sm lg:border-amber-500 lg:cursor-pointer">Pizzas</button>
        <button className="lg:border-1 lg:px-4 lg:py-2 lg:bg-orange-500 lg:rounded-lg lg:text-sm lg:border-amber-500 lg:cursor-pointer">Salades</button>
      </section>
    </div>
  );
}

function Engagement(){
  return(
    <div>
      <section className="lg:w-1/2 lg:p-4  ">
	<div className="">
	  <p className="lg:font-serif lg:text-3xl lg:font-bold lg:text-center">L'engagement de FoodExpress</p>
	</div>
	<p className="lg:my-8">Chez FoodExpress, nous croyons que la restauration rapide ne doit jamais se faire au détriment de la qualité. C'est pourquoi, nous avons repensé l'expérience de livraison de bout en bout.</p>
	<div  className=" lg:flex lg:my-8">
	  <div className="lg:w-2/5 lg:border-1 lg:border-transparent lg:shadow-lg  lg:mx-auto lg:p-4 lg:rounded-lg">
	    <p className="lg:font-bold">Rapidité absolue</p>
	    <p className="lg:">Préparation optimisée et algorithme de livraison pour un plat chaud chez vous en moins de 30 minutes.</p>
          </div>
	  <div className="lg:w-2/5 lg:border-1 lg:border-transparent lg:shadow-lg lg:mx-auto lg:p-4 lg:rounded-lg">
	    <p className="lg:font-bold" >Ingrédients frais</p>
	    <p className="lg:">Nous sélectionnons rigoureusement nos produits auprès de producteurs locaux chaque matin.</p>
          </div>
	</div>
      </section>

      <section className="lg:w-1/2 lg:p-4">
	
      </section>

    </div>
    
  );
}


function Foot(){
  return(
    <footer className="lg:bg-gray-300  lg:text-md lg:font-arial lg:p-10">
     < div className="lg:flex lg:ml-2">
      <div className="lg:w-2/7 lg:mx-auto lg:px-8 lg:ml-20">
	<p className="lg:text-orange-600 lg:text-xl lg:font-bold lg:font-serif lg:mb-6">FoodExpress</p>
	<p className="lg:mb-8 ">La meilleure façon de satisfaire vos envies, livrée rapidement et avec le sourire</p>
	<h4 className="lg:font-bold">Abonnez-vous à la newsletter</h4>
	<input type="email" placeholder="Entrez votre email" className="lg:border-1 lg:border-black lg:rounded lg:bg-white lg:mr-1 lg:p-1 lg:text-sm lg:w-3/4 lg:cursor-text" />
	<button className="lg:border-1 lg:border-orange-600 lg:text-white lg:rounded lg:bg-orange-600 lg:p-1 lg:text-sm lg:cursor-pointer">S'inscrire</button>
      </div>

      <div className="lg:w-2/7 lg:mx-auto lg:px-22 ">
	<p className="md:text-black md:text-xl font-bold lg:mb-6 lg:font-serif">Contactez-nous</p>
	<div className="lg:mb-4">
	  <img src="" alt="" />
	  <p>Avenue de la Gastronomie 75001 Paris</p>
	</div>
	<div className="lg:mb-4">
	  <img src="" alt="" />
	  <p>01 23 45 67 89</p>
	</div>
	<div className="">
	  <img src="" alt="" />
	  <p>foodexpress_lebon@gmail.com</p>
	</div>
      </div>

      <div className="lg:w-2/7 lg:mx-auto lg:px-25">
	<p className="md:text-black md:text-xl font-bold lg:mb-6 lg:font-serif">Liens utiles</p>
	<p className="lg:mb-2">Facebook</p>
	<p className="lg:mb-2">Instagram</p>
	<p className="lg:mb-2">Twitter</p>
	<p className="lg:mb-2">Contact</p>
	<p className="lg:mb-2">Mentions Légales</p>
      </div>
     </div>
     <>
       <p className="lg:ml-30 lg:mt-2">@2026---Tous droits résevés sur ce produit</p>
     </>
    </footer>
  );
}

function App() {
  return (
  <>
    <Nav />
    <Accueil />
    <Plat />
    <Engagement />
    <Foot />
  </>
  )
}

export default App
