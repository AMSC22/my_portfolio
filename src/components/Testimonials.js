const Testimonials = () => {
    const testimonials = [
      {
        name: "Marie Dupont",
        role: "Responsable Marketing",
        feedback:
          "Un travail de qualité avec une grande attention aux détails. Je recommande vivement !",
        image: "https://via.placeholder.com/150", // Remplace par une vraie photo
      },
      {
        name: "Jean Martin",
        role: "CEO, Startup Tech",
        feedback:
          "La meilleure expérience que j'ai eue avec un développeur. Créatif, rapide et efficace.",
        image: "https://via.placeholder.com/150", // Remplace par une vraie photo
      },
      {
        name: "Aïcha Ndiaye",
        role: "Fondatrice, E-commerce Afrique",
        feedback:
          "Un véritable partenaire dans la création de notre plateforme. Toujours à l'écoute.",
        image: "https://via.placeholder.com/150", // Remplace par une vraie photo
      },
    ];
  
    return (
      <section id="testimonials" className="bg-gray-100 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-futura text-gray-900 mb-6">
              Témoignages
            </h2>
            <p className="text-lg text-gray-700">
              Voici ce que mes clients disent de mon travail.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition duration-300"
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-24 h-24 rounded-full mb-4"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-gray-900">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">{testimonial.role}</p>
                <p className="text-gray-700 italic">"{testimonial.feedback}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default Testimonials;
  