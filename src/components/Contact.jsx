import assets from "../assets/assets";

const Contact = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Let’s talk about your project
            </h2>

            <p className="mt-6 text-gray-600">
              Have an idea in mind? We’d love to hear about it.
              Fill out the form and our team will get back to you.
            </p>
          </div>

          {/* Right Side Form */}
          <form className="space-y-6">

            {/* Name Input */}
            <div className="relative">
              <img
                src={assets.person_icon}
                alt="person"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 opacity-60"
              />
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email Input */}
            <div className="relative">
              <img
                src={assets.email_icon}
                alt="email"
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 opacity-60"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-gray-300 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Message */}
            <textarea
              rows="4"
              placeholder="Your message"
              className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:opacity-90 transition"
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
