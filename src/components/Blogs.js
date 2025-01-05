const Blog = () => {
    const articles = [
      {
        id : 1,
        title : "Comment développer un portfolio attrayant",
        description :
          "Découvrez les meilleures pratiques pour créer un portfolio qui capte l'attention.",
        image : "https://via.placeholder.com/400x250",
        link : "#",
        date : "31 Décembre 2024",
      },
      {
        id : 2,
        title : "Les tendances du développement web en 2024",
        description :
          "Un aperçu des technologies et frameworks à surveiller cette année.",
        image : "https://via.placeholder.com/400x250",
        link : "#",
        date : "20 Décembre 2024",
      },
      {
        id : 3,
        title : "Maximisez vos ventes en ligne avec ces stratégies",
        description :
          "Des conseils pratiques pour améliorer la performance de votre e-commerce.",
        image : "https://via.placeholder.com/400x250",
        link : "#",
        date : "10 Décembre 2024",
      },
    ] ;
  
    return (
      <section id="blog" className="bg-gray-100 py-16 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-futura text-gray-900 mb-4">
              Mes Articles
            </h2>
            <p className="text-lg text-gray-700">
              Explorez mes dernières publications sur le développement, le
              Commerce et bien plus encore.
            </p>
          </div>
          <div className="grid md :grid-cols-2 lg :grid-cols-3 gap-8">
            {articles.map((article) => (
              <div
                key={article.id}
                className="bg-white shadow-lg rounded-lg overflow-hidden hover :shadow-2xl transition-shadow duration-300"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">{article.date}</p>
                  <p className="text-gray-700 mb-4">{article.description}</p>
                  <a
                    href={article.link}
                    className="text-blue-500 font-semibold hover :underline"
                  >
                    Lire plus →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    ) ;
  } ;
  
  export default Blog ;
  