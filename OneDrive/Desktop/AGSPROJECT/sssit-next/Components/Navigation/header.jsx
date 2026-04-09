import Image from "next/image";
import Link from "next/link";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Header() {
  return (
    <header
      className="w-100 shadow-sm"
      style={{
        background: "linear-gradient(135deg, #020617)",
        zIndex: 1000,
      }}
    >
      <div className="container-fluid py-2">
        <div className="row align-items-center">

      

          {/* 🔹 Contact Info */}
          <div className="col-12 col-md-2 text-center text-white">
           

            <div className="small mt-1 fw-bold">
            For Enquiry : +91- 
              <a href="tel:9866144861" className="ms-2 text-white text-decoration-none">
              9866144861
           </a> 
            </div>
            
          </div>
          <div className="col-12 col-md-3 fs-7  text-center text-white fw-bold">
                 <a
                href="https://wa.me/919160521572"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
              
              
              Join WhatsApp Community
              </a>

            </div>
              <div className="col-12 col-md-2  text-center text-white fw-bold">
             Free Tutorials

            </div>
              <div className="col-12 col-md-2  text-center text-white fw-bold">
              Hire From Us

            </div>

          {/* 🔹 Social Icons */}
          <div className="col-12 col-md-3 d-flex justify-content-center justify-content-md-end gap-3 pe-md-4 mt-2 mt-md-0">
            <a href="#" target="_blank">
              <FaLinkedin size={22} color="#0A66C2" />
            </a>
            <a href="#" target="_blank">
              <FaInstagram size={22} color="#E4405F" />
            </a>
            <a href="#" target="_blank">
              <FaFacebook size={22} color="#1877F2" />
            </a>
            <a href="#" target="_blank">
              <FaYoutube size={22} color="#FF0000" />
            </a>
            <a href="#" target="_blank">
              <FaXTwitter size={22} color="#ffffff" />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}