import assets from "../assets/assets";

const Services = () => {

  // 1️⃣ Data array bana rahe hain
  const services = [
    {
      icon: assets.ads_icon,
      title: "Advertising",
      desc: "We turn bold ideas into powerful digital solutions that connect and engage."
    },
    {
      icon: assets.content_icon,
      title: "Content marketing",
      desc: "Creative strategies that help your brand grow and build trust."
    },
    {
      icon: assets.marketing_icon,
      title: "Content writing",
      desc: "High-quality content crafted to inform and convert your audience."
    },
    {
      icon: assets.social_icon,
      title: "Social media",
      desc: "Build meaningful engagement and grow your digital presence."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          How can we help?
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          From strategy to execution, we craft digital solutions that move your business forward.
        </p>

        {/* Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition text-left"
            >

              {/* Icon */}
              <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-full mb-6">
                <img src={service.icon} alt="icon" className="h-6" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm">
                {service.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Services;
