const Services = () => {
    const services = [
      {
        title: "Développement Web et Mobile",
        description:
          "Création de sites internet modernes et d'applications web et mobiles performantes pour tous types d'entreprises.",
        icon: "🌐",
      },
      {
        title: "Commerce Physique et en Ligne",
        description:
          "Solutions innovantes pour booster vos ventes en ligne ou améliorer votre boutique physique.",
        icon: "🛍️",
      },
      {
        title: "Enseignement",
        description:
          "Cours personnalisés en mathématiques, physique, chimie, informatique, français et anglais pour les classes de la 6ème et en Terminale.",
        icon: "🎓",
      },
      {
        title: "Formation en Simple Python",
        description:
          "Cours personnalisés en Python pour les débutants qui veulent se lancer dans le domaine.",
        icon: "🎓",
      },
      {
        title: "Formation en Python, Flask, Fastapi",
        description:
          "Cours basique en Python et l'un des 2 de ses frameworks Flask et Fastapi pour le développement backend des applications web.",
        icon: "🎓",
      },
      {
        title: "Formation en HTML5, CSS3, JavaScript",
        description:
          "Cours personnalisés en HTML5, CSS3, JavaScript pour les passionnés de sites web qui aimeraient faire carrière dans le monde de marketing digital et autres. ",
        icon: "🎓",
      },
      {
        title: "Formation en PHP et Laravel",
        description:
          "Formations basique en PHP et l'un de ses frameworks Laravel",
        icon: "🎓",
      },
    ];
  
    return (
      <section id="services" className="bg-gray-100 text-gray-800 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold font-futura text-gray-900 mb-6">
              Mes Services
            </h2>
            <p className="text-lg text-gray-700 mb-12">
              Découvrez les différents services que je propose, adaptés à vos
              besoins professionnels et personnels.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transform transition duration-300"
              >
                <div className="text-4xl text-blue-500 mb-4 text-center">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-700 text-center">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default Services;
  