import assets from "../assets/assets";

const Work = () => {

  // 1️⃣ Data array bana rahe hain
  const works = [
    {
      image: assets.work_mobile_app,
      title: "Mobile app marketing",
      desc: "We turn bold ideas into powerful digital solutions that connect."
    },
    {
      image: assets.work_dashboard_management,
      title: "Dashboard management",
      desc: "Innovative dashboards designed for performance and growth."
    },
    {
      image: assets.work_fitness_app,
      title: "Fitness app promotion",
      desc: "Creative campaigns that inspire and drive engagement."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Our latest work
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Browse our portfolio of innovative digital projects that showcase creativity, performance, and results.
        </p>

        {/* Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-left">

          {works.map((work, index) => (
            <div key={index} className="group">

              {/* Image */}
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={work.image}
                  alt={work.title}
                  className="rounded-2xl group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-lg font-semibold">
                {work.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm mt-2">
                {work.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Work;
