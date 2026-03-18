import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="border-t mt-20">
      <div className="container mx-auto px-4 2xl:px-20 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">

        {/* logo */}
        <img
          src={assets.job_orbit_logo}
          alt="logo"
          className="w-36 sm:w-40 object-contain"
        />

        {/* copyright */}
        <p className="text-sm text-gray-500 text-center sm:text-left sm:border-l sm:border-gray-300 sm:pl-6">
          © SoumilJain.dev — All rights reserved.
        </p>

        {/* social */}
        <div className="flex items-center gap-3">
          <img
            src={assets.facebook_icon}
            alt="facebook"
            className="w-9 cursor-pointer hover:scale-110 transition"
          />
          <img
            src={assets.twitter_icon}
            alt="twitter"
            className="w-9 cursor-pointer hover:scale-110 transition"
          />
          <img
            src={assets.instagram_icon}
            alt="instagram"
            className="w-9 cursor-pointer hover:scale-110 transition"
          />
        </div>

      </div>
    </footer>
  )
}

export default Footer