import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container flex flex-col md:flex-row justify-between items-center gap-6 py-6 px-4">
        <div className="flex flex-col justify-center">
          <p className="text-sm md:text-base cursor-pointer hover:underline">
            Terms & Conditions
          </p>
        </div>

        {/* ✅ Social icons with clickable links */}
        <div className="socials flex gap-4">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon transition-transform duration-200 hover:scale-110"
            >
              <img
                src={socialImg.imgPath}
                alt="social icon"
                className="w-8 h-8 md:w-10 md:h-10"
              />
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-sm md:text-base">
            © {new Date().getFullYear()} Nityashree SP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
