import React from "react";
import "./Footer.css";

const productColumns = [
  ["Vita Renew", "Testobites", "Audizen", "Nerve Flow", "Uro flow"],
  ["Vita Renew", "Testobites", "Audizen", "Nerve Flow", "Memof"],
  ["Vita Renew", "Testobites", "Audizen", "Nerve Flow", "Derma care"],
  ["Vita Renew", "Testobites", "Audizen", "Nerve Flow", "TestoZen"],
  ["Vita Renew", "Testobites", "Audizen", "Nerve Flow", "True Fem"],
];

const Footer = () => {
  return (
    <section className="footer-real-wrapper">

      {/* ---- TOP GREY AREA ---- */}
      <div className="footer-grey-block">

        <div className="footer-info-col">
          <h2>Have a Question?</h2>
          <p>
            Check out our FAQs where<br/>
            we answer the most<br/>
            commonly asked questions
          </p>

          <button>Read FAQs</button>
        </div>

        <div className="footer-info-col">
          <h2>Connect With Us</h2>
          <p>
            Enjoy free shipping for all<br/>
            orders.
          </p>

          <b>1-800-822-7777</b>
        </div>

        <div className="footer-info-col">
          <h2>We're Social</h2>
          <p>Like us, love us, follow us!</p>
        </div>

      </div>


      {/* ---- BLUE BAR ---- */}
      <div className="footer-blue-section">

        <div className="blue-left">
          <h2>Let's Grow Together</h2>
          <p>We'll keep it simple. Only the news and updates you need.</p>
        </div>

        <div className="blue-right">
          <input placeholder="Please Enter Your Email"/>
          <button>Submit</button>
        </div>

      </div>


      {/* ---- WHITE DETAILS SECTION ---- */}
      <div className="footer-details">

        <div className="footer-address-block">
          <img src="./healthdesk.png" alt="" />

          <p>
            Address: 7823 Red Oak Trail, Austin,<br/>
            TX, 78745, United States <br/>
            Phone: (512) 555-2376 <br/>
            Email: Ereforce@outlook.com
          </p>
        </div>

        <div className="footer-product-block">
          <h3>Our Products</h3>

          <div className="footer-product-cols">
            {productColumns.map((col, idx) => (
              <ul key={idx}>
                {col.map((item,i)=>(
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>


      {/* ---- FDA Disclaimer ---- */}
      <div className="fda-block">
        <p>
          These statements have not been evaluated by the Food and Drug Administration.
        </p>
        <p>
          These products are not intended to diagnose, treat, cure or prevent any disease. Individual results may vary.
        </p>

        <div className="pay-icons">
          <img src="./cards.png"/>

        </div>
      </div>


      {/* ---- bottom legal ---- */}
      <div className="footer-legal">
        <p>© 2025, Health Desk Clinic. All Rights Reserved.</p>

        <div className="legal-links">
          <span>Terms And Conditions</span>
          <span>|</span>
          <span>Privacy Policy</span>
          <span>|</span>
          <span>Contact Us</span>
        </div>
      </div>

    </section>
  );
};

export default Footer;
