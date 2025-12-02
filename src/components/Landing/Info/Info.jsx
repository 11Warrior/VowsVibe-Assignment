import React from 'react'
import './Info.css'

const Info = () => {
    return (
        <section className="health-section">
            {/* HEADER */}
            <div className="health-header">
                <h1>
                    Health Care Desk
                    <br />
                    The Future Of Smart Health
                </h1>

                <p>
                    At Health Care Desk, we are committed to producing supplements that
                    harness the power of all-natural superfoods. Our products help support
                    the body’s natural processes, improving our customers' quality of life.
                </p>
            </div>

            <div className="health-content">
                <div className="health-image">
                    <img src="./fruits.jpg" alt="Natural Components" />
                </div>

                <div className="health-text">
                    <h2>100% Natural Components</h2>
                    <h3>Nature-Powered Wellness You Can Trust</h3>

                    <p>
                        We harness the goodness of nature to create supplements enriched with
                        premium, research-backed superfood extracts. Each formula is carefully
                        crafted to promote overall vitality and deliver proven health benefits.
                        At Health Desk Care, we uphold the highest standards of quality,
                        safety, and regulatory compliance, ensuring every product you choose is
                        both effective and trustworthy.
                    </p>

                    <button className="learn-btn">Learn More</button>
                </div>
            </div>

            <div className="health-content">
                <div className="health-text">
                    <h2>Research-Backed Formulations
                    </h2>
                    <h3>Formulated with Clinically Tested Ingredients
                    </h3>

                    <p>
                        We combine the expertise of our physicians with the latest health data and medical research, ensuring every supplement is thoughtfully formulated for maximum benefit.
                    </p>

                    <button className="learn-btn">Learn More</button>
                </div>
                <div className="health-image">
                    <img src="./lab.jpg" alt="Natural Components" />
                </div>
            </div>

            <div className="health-content">
                <div className="health-image">
                    <img src="./factory.jpg" alt="Natural Components" />
                </div>

                <div className="health-text">
                    <h2>Eco-Conscious Manufacturing
                    </h2>
                    <h3>Nature-Powered Wellness You Can Trust</h3>

                    <p>
                        Our supplements are crafted in certified facilities that meet and exceed industry standards — ensuring exceptional quality while minimizing environmental impact. Through eco-friendly processes and a commitment to reducing our carbon footprint, we create wellness solutions that are as good for the planet as they are for you.
                    </p>

                    <button className="learn-btn">Learn More</button>
                </div>
            </div>

        </section>
    )
}

export default Info