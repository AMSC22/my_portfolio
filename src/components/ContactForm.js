import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleInput = (e) => {
    // Cela assure que les données auto-remplies par le navigateur sont bien capturées
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("https://formspree.io/f/xjkkpwly", {
        method: "POST",
        body: JSON.stringify({ name: formData.name, email: formData.email, message: formData.message }),
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
    // Simuler l’envoi du formulaire (peut être remplacé par une requête API)
      setFormStatus("Message envoyé avec succès !");
      setTimeout(() => setFormStatus(""), 5000);
      // Réinitialiser le formulaire
      setFormData({ name: "", email: "", message: "" });
      } else {
          setFormStatus("Une erreur s'est produite lors de l'envoi de l'e-mail.") ;
       }
    } catch (error) {
      console.error("Erreur :", error);
      setFormStatus("Impossible d'envoyer l'e-mail.");
    }
  };

  return (
    <section id="contact" className="bg-gray-100 py-16 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-futura text-gray-900 mb-6">
            Contactez-moi
          </h2>
          <p className="text-lg text-gray-700">
            Vous avez une question, une collaboration ou un projet en tête ? Envoyez-moi un message !
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8"
        >
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-gray-700 text-sm font-semibold mb-2"
            >
              Nom
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onInput={handleInput}
              placeholder="Entrez votre nom"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onInput={handleInput}
              placeholder="Entrez votre email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-gray-700 text-sm font-semibold mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              onInput={handleInput}
              placeholder="Entrez votre message"
              rows="5"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <button
            type="submit"
            aria-label="Envoyer le formulire"
            className="w-full bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            Envoyer
          </button>
          {formStatus && (
            <p className="text-center text-green-500 mt-4">{formStatus}</p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
