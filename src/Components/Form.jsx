import React, { useState, forwardRef } from "react";
import emailjs from 'emailjs-com';
import marks from "../images/marks.svg";
import group from "../images/group.svg";
import icon3 from "../images/icon3.svg";
import icon4 from "../images/icon4.svg";
import phone from "../images/phone.svg";
import mail from "../images/mail.svg";
import wapp from "../images/WAPP.svg";
import bin from "../images/bin.svg";
import "../styles/form.css";

const Form = forwardRef((props, ref) => {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !phoneNumber) {
      alert("Please fill in all fields");
      return;
    }

    const templateParams = {
      user_name: name,
      user_phone: phoneNumber,
    };

    emailjs.send(
      "service_33o75tx",
      "template_oqar2fc",
      templateParams,
      "RLMFJ8-CgezCWWgKg"
    )
    .then((response) => {
      alert("Form successfully submitted!");
      setName("");
      setPhoneNumber("");
    }, (error) => {
      alert("Error sending, please try again later.");
      console.error(error);
    });
  };

  return (
    <div className="form-container"> 
     <div className="form-main-title">Booking Form</div>
    <div ref={ref} className="form-section">
     

      <div className="form-wrapper">
        {/* Левая часть */}
        <div className="form-left">
          <div className="section-title">
            <span>Our guarantees</span>
            <img src={marks} alt="marks" />
          </div>

          <div className="guarantees-list">
            <div className="guarantee-item">
              <img src={group} alt="check" />
              <span>Transparent pricing with no hidden fees</span>
            </div>
            <div className="guarantee-item">
              <img src={group} alt="check" />
              <span>On-time service delivery</span>
            </div>
            <div className="guarantee-item">
              <img src={group} alt="check" />
              <span>Friendly communication and honest work</span>
            </div>
          </div>

          <div className="section-title">
            <span>Ask Us</span>
            <img src={icon3} alt="ask" />
          </div>
          <div className="questions">
            <span>- How soon can you come after booking?</span>
            <span>- Do you work on weekends?</span>
            <span>- What cleaning products do you use?</span>
            <span>- Is gutter cleaning safe for my roof?</span>
            <span>- Do I need to be home during the service?</span>
          </div>
        </div>

        {/* Правая часть */}
        <div className="form-right">
          <div className="section-title">
            <span>Contact Us</span>
            <img src={icon4} alt="contact" />
          </div>

          <div className="contacts">
            <div className="contact-item">
              <img src={phone} alt="phone" />
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div>+1 647 628 4081</div>
                <div className="contact-subtext">Our manager</div>
              </div>
            </div>

            <div className="contact-item">
              <img src={mail} alt="mail" />
              <div>Y3670010@gmail.com</div>
            </div>

            <div className="contact-item">
              <img src={wapp} alt="wapp" />
              <div>647 272 34 57</div>
            </div>
          </div>

   <form className="contact-form" onSubmit={handleSubmit}>
  <div className="form-fields">
    <input 
      type="text" 
      placeholder="Name" 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    />
    <input 
      type="tel" 
      placeholder="Phone" 
      value={phoneNumber} 
      onChange={(e) => setPhoneNumber(e.target.value)} 
    />
    <button type="submit">
      Submit
      <img src={bin} alt="bin" />
    </button>
  </div>
</form>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Form;