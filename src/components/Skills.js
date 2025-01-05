const Skills = () => {
    const skills = [
      {
        title : "Développement Web & Mobile",
        description :
          "Création de sites web modernes, d’applications mobiles performantes et d’API robustes.",
        icon : "🌐", // Icône associée
      },
      {
        title : "Commerce Physique & En Ligne",
        description :
          "Gestion de boutiques physiques et développement de plateformes e-commerce.",
        icon : "🛒",
      },
      {
        title : "Enseignement",
        description :
          "Transmission des connaissances en mathématiques, physique, chimie, informatique, français et anglais pour les classes de la 6ème en Terminale.",
        icon : "📚",
      },
      {
        title : "Réseau Informatique",
        description :
          "Simulation d'un Réseau Informatique avec Packet Tracer.",
        icon : "📚",
      },
      {
        title : "Gestion de Projets",
        description :
          "Organisation, suivi et coordination de projets multidisciplinaires.",
        icon : "📈",
      },
    ] ;
  
    return (
      <section id="compétences" className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 text-center">
          {/* Titre de la section */}
          <h2 className="text-3xl md :text-4xl font-bold font-futura mb-8 text-gray-800">
            Mes Domaines de Compétences
          </h2>
  
          {/* Grille des compétences */}
          <div className="grid grid-cols-1 md :grid-cols-2 lg :grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 bg-white shadow-md rounded-lg hover :shadow-xl transition-shadow duration-300"
              >
                {/* Icône */}
                <div className="text-5xl mb-4 text-blue-500">{skill.icon}</div>
                {/* Titre */}
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {skill.title}
                </h3>
                {/* Description */}
                <p className="text-lg text-gray-500">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ) ;
  } ;
  
  export default Skills ;
  