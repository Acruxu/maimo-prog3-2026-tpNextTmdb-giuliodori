const Footer = () => {
  const links = ["Tendencias", "Populares", "Estrenos"];

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        
        <div className="flex flex-col md:flex-row justify-between gap-10">
          
          <div>
            <h2 className="text-white text-3xl font-bold">
              Noir
            </h2>

            <p className="text-gray-400 mt-3 max-w-sm leading-relaxed">
              Descubrí nuevas películas, explorá tendencias y encontrá tu
              próxima historia favorita.
            </p>
          </div>

          <div>
            <h3 className="text-white mb-4 font-medium">
              Explorar
            </h3>

            <ul className="space-y-3 text-gray-400">
              {links.map((item) => (
                <li
                  key={item}
                  className="hover:text-white transition cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-4 font-medium">
              Seguinos
            </h3>

            <ul className="flex gap-5 text-gray-400 flex-wrap">
              <li className="hover:text-white cursor-pointer">
                Instagram
              </li>

              <li className="hover:text-white cursor-pointer">
                Twitter
              </li>

              <li className="hover:text-white cursor-pointer">
                Github
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-500">
          <p>© 2026 Noir</p>

          <p>Diseñado para amantes del cine</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;