const Timeline = () => {
    const timelineEvents = [
      {
        year : "2018",
        title : " Début dans le Développement ",
        description : " J'ai commencé mon voyage dans le développement web et mobile. ",
      },
      {
        year : "2021",
        title : "Premier Projet Professionnel",
        description :
          "Création d'une plateforme e-commerce pour des clients.",
      },
      {
        year : "2022",
        title : "Expansion dans l'Enseignement",
        description :
          "J'ai commencé à enseigner les mathématiques, la physique, et la programmation.",
      },
      {
        year : "2023",
        title : "Lancement de Projets Personnels",
        description :
          "Développement de plusieurs projets, notamment des microservices et des applications modernes.",
      },
      {
        year : "2024",
        title : "Aujourd'hui",
        description :
          "Je continue à évoluer dans le développement, le commerce et l'enseignement.",
      },
    ] ;
  
    return (
      <section id= "timeline" className= "bg-gray-100 py-20">
        <div className= "container mx-auto px-6 ">
          <div className= "text-center mb-12">
            <h2 className= "text-4xl font-bold font-futura text-gray-900 mb-6 ">
              Mon Parcours
            </h2>
            <p className= "text-lg text-gray-700 ">
              Une chronologie des étapes marquantes de ma carrière.
            </p>
          </div>
          <div className= "relative border-l border-gray-300 ">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className= "mb-10 ml-6 flex flex-col sm :flex-row items-start sm :items-center "
              >
                <div className= "w-6 h-6 bg-blue-500 rounded-full absolute -left-3 "></div>
                <div className= "sm :w-1/3 text-gray-700 ">
                  <p className= "text-lg font-semibold ">{event.year}</p>
                </div>
                <div className= "bg-white shadow-lg rounded-lg p-6 sm :ml-6 w-full sm :w-2/3 ">
                  <h3 className= "text-xl font-semibold text-gray-900 mb-2 ">
                    {event.title}
                  </h3>
                  <p className= "text-gray-700 ">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    ) ;
  } ;
  
  export default Timeline ;
  