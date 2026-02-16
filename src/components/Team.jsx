import { teamData } from "../assets/assets";

const Team = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Meet the team
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          A passionate team of digital experts dedicated to your brand’s success.
        </p>

        {/* Team Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {teamData.map((member, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition"
            >

              {/* Profile Image */}
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full mx-auto object-cover"
              />

              {/* Name */}
              <h3 className="mt-4 font-semibold text-gray-800">
                {member.name}
              </h3>

              {/* Title */}
              <p className="text-sm text-gray-500">
                {member.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Team;
