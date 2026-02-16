import assets from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* Top Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Left Side */}
          <div className="text-center md:text-left">
            <img
              src={assets.logo_dark}
              alt="logo"
              className="h-6 mx-auto md:mx-0"
            />
            <p className="mt-4 text-sm text-gray-400 max-w-sm">
              We create impactful digital experiences that connect brands 
              with their audience and drive growth.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6">
            <img src={assets.facebook_icon} alt="fb" className="h-5 cursor-pointer hover:opacity-70 transition" />
            <img src={assets.twitter_icon} alt="tw" className="h-5 cursor-pointer hover:opacity-70 transition" />
            <img src={assets.instagram_icon} alt="ig" className="h-5 cursor-pointer hover:opacity-70 transition" />
            <img src={assets.linkedin_icon} alt="ln" className="h-5 cursor-pointer hover:opacity-70 transition" />
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 agency.ai. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
