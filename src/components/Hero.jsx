import assets from "../assets/assets";

const Hero = () => {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white shadow px-4 py-2 rounded-full text-sm mb-8">
          <img 
            src={assets.group_profile} 
            alt="group" 
            className="h-6"
          />
          Trusted by 10k+ people
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
          Turning imagination into <br />
          <span className="text-blue-600">digital</span> impact.
        </h1>

        {/* Paragraph */}
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
          Creating meaningful connections and turning big ideas 
          into interactive digital experiences.
        </p>

        {/* Hero Image */}
        <div className="mt-16">
          <img
            src={assets.hero_img}
            alt="hero"
            className="rounded-3xl shadow-lg mx-auto"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
