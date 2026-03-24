import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>anuragdev80@gmail.com</p>
            <h4>Phone</h4>
            <p>+91 9235865462</p>
            <h4>Location</h4>
            <p>Jalaun, Uttar Pradesh, India</p>
          </div>
          {/* Social Links removed per user instruction */}
          <div className="contact-box">
            <h2>
              Developed and Built <br /> by <span>Anurag Rathaur</span>
            </h2>
            <h5>
              <MdCopyright /> 2024
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
