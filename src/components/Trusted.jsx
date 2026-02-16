import { company_logos } from "../assets/assets";

const Trusted = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Section Title */}
        <p className="text-gray-500 mb-10">
          Trusted by Leading Companies
        </p>

        {/* Logos Container */}
        <div className="flex flex-wrap justify-center items-center gap-10">
          {company_logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt="company logo"
              className="h-6 opacity-70 hover:opacity-100 transition"
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Trusted;
