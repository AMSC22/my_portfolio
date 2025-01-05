import portfolio from "../assets/Images/portfolio.webp"

const Hero = () => {
    return (
      <section id="home" className="bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-900 text-white py-20">
        <div className="container mx-auto px-6 flex flex-col-reverse lg:flex-row items-center lg:justify-between">
          {/* Texte principal */}
          <div className="text-center lg:text-left lg:w-1/2 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight font-futura">
              Bienvenue sur <span className="text-yellow-400">Mon Portfolio</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed">
              Je suis un professionnel polyvalent, spécialisé dans le
              développement web et mobile, le commerce en ligne et l'enseignement.
              Découvrez mes projets, services, et mon expérience unique !
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row">
              <a
                href="#projets"
                className="bg-yellow-400 text-black px-6 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-yellow-300 transition duration-300"
              >
                Voir Mes Projets
              </a>
              <a
                href="#contact"
                className="border-2 border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-400 hover:text-black transition duration-300"
              >
                Me Contacter
              </a>
            </div>
          </div>
  
          {/* Image ou Illustration */}
          <div className="mb-10 lg:mb-0 lg:w-1/2 flex justify-center">
            <img
              src={portfolio}
              alt="Illustration du portfolio"
              className="rounded-lg shadow-2xl h-[550px] w-auto max-w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    );
  };
  
  export default Hero;
  