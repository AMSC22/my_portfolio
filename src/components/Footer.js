const Footer = () => {
    return (
      <footer className="bg-gray-900 text-white py-10">
        <div className="container mx-auto px-6">
          {/* Section principale */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Section À propos */}
            <div>
              <h3 className="text-lg font-bold font-futura mb-4">À propos</h3>
              <p className="text-sm text-gray-400">
                Bienvenue sur mon portfolio ! Je suis un passionné de développement, de commerce et d'enseignement. 
                Mon objectif est de fournir des solutions modernes et efficaces.
              </p>
            </div>
  
            {/* Section Liens rapides */}
            <div>
              <h3 className="text-lg font-bold font-futura mb-4">Liens rapides</h3>
              <ul   className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2">
                <li>
                  <a
                    href="#about"
                    className="text-sm text-gray-400 hover :text-white transition-colors"
                  >
                    À propos
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="text-sm text-gray-400 hover :text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#projets"
                    className="text-sm text-gray-400 hover :text-white transition-colors"
                  >
                    Projets
                  </a>
                </li>
                <li>
                  <a
                    href="#compétences"
                    className="text-sm text-gray-400 hover :text-white transition-colors"
                  >
                    Compétences
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-gray-400 hover :text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Section Contact */}
            <div>
              <h3 className="text-lg font-bold font-futura mb-4">Contact</h3>
              <p className="text-sm text-gray-400">
                Email : { " "}
                <a
                  href="mailto :example@mail.com"
                  className="text-blue-400 hover :underline"
                >
                  Azangmo.cedric@gmail.com
                </a>
              </p>
              <p className="text-sm text-gray-400">Téléphone : (+237) 655 73 13 42 / 651 38 29 14</p>
              <p className="text-sm text-gray-400">Localisation : Douala, Cameroun</p>
            </div>
          </div>
  
          {/* Ligne de séparation */}
          <hr className="border-gray-700 my-8" />
  
          {/* Section Copyright */}
          <div className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Mon Portfolio. Tous droits réservés.
          </div>
        </div>
      </footer>
    ) ;
  } ;
  
  export default Footer ;
  