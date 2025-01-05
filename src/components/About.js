import profil from "../assets/Images/profil.jpg"

const About = () => {
    return (
      <section id="about" className="bg-gray-100 text-gray-900 py-20 font-bold">
        <div className="container mx-auto px-6 text-center lg:text-left">
          <div className="lg:flex lg:items-center lg:justify-between">
            {/* Section Texte */}
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-futura text-gray-900">
                À propos de moi
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Je suis un professionnel polyvalent avec une passion pour
                l'innovation et l'excellence. Mon expertise couvre plusieurs
                domaines : 
                <span className="text-blue-600 font-bold"> développement web et mobile</span>, 
                <span className="text-green-600 font-bold"> commerce physique et en ligne</span>, 
                et <span className="text-indigo-600 font-bold">enseignement.</span>
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Mon objectif est de fournir des solutions efficaces et innovantes,
                en créant des expériences mémorables pour mes clients et partenaires.
                J'apporte créativité, rigueur et dévouement à chaque projet.
              </p>
            </div>
  
            {/* Section Image */}
            <div className="lg:w-1/2 mt-10 lg:mt-0 flex justify-center">
              <img
                src={profil}
                alt="Portrait de moi"
                className="rounded-lg shadow-lg h-[550px] w-auto"
                loading="lazy"
              />
            </div>
          </div>
  
          {/* Section Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white shadow-lg rounded-lg p-6 text-center">
              <h3 className="text-2xl font-bold text-gray-900">5+</h3>
              <p className="text-gray-600 mt-2">Années d'expérience</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 text-center">
              <h3 className="text-2xl font-bold text-gray-900">10+</h3>
              <p className="text-gray-600 mt-2">Projets réalisés</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 text-center">
              <h3 className="text-2xl font-bold text-gray-900">10+</h3>
              <p className="text-gray-600 mt-2">Clients satisfaits</p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 text-center">
              <h3 className="text-2xl font-bold text-gray-900">3+</h3>
              <p className="text-gray-600 mt-2">Domaines d'expertise</p>
            </div>
          </div>
        </div>
      </section>
    );
  };
  
  export default About;
  