import React from "react";
import "./Hero.css";

const Hero = () => {
    const cards = [
        {
            title: "Weight Loss",
            desc: "Shop trusted weight loss products that help boost metabolism and support your journey to a healthier you",
            icon: "./weight.png",
        },
        {
            title: "Nerve Pain",
            desc: "Find relief with nerve pain products formulated to soothe discomfort and support healthy nerve function",
            icon: "./nerve.png",
        },
        {
            title: "Skin Care",
            desc: "Explore premium skincare products that nourish, protect, and enhance your natural glow",
            icon: "./skincare.png",
        },
        {
            title: "Men’s Health",
            desc: "Discover men's health products designed to boost energy, strength, and overall well-being.",
            icon: "./menshealth.png",
        },
        {
            title: "Women’s Health",
            desc: "Explore women’s health products designed to support hormonal balance and wellness",
            icon: "./doctoravatar.png",
        },
        // {
        //     title: "Heart Care",
        //     desc: "Support cardiovascular wellness with formulas made to enhance circulation and heart vitality",
        //     icon: "./icons/heart.png",
        // },
    ];
    return (
        <section className="hero">
            <div className="hero-top">
                <div className="hero-top-contents">
                    <div className="hero-text">
                        <h1>
                            Health Desk Clinic:
                            <br />
                            All Natural Supplements
                        </h1>

                        <p>
                            Health Care Desk is the premier choice for those seeking wellness
                            through wholesome, superfood-enriched formulas that actually work.
                            Our all-natural, organic health supplements are designed to give
                            your body what it needs to thrive and optimize your health each day!
                        </p>
                        <button className="hero-btn">Shop Now</button>
                    </div>
                    <div className="hero-image">
                        <img src="./doctor.png" alt="Doctor" />
                    </div>
                </div>

            </div>

            <div className="hero-bottom">
                <div className="bottom-title">
                    <h1>
                        Nutrition Solutions <br />
                        for Your Complete Well-Being

                    </h1>
                </div>

                <div className="cards">
                    {cards.map((card, key) => (
                        <div className="card" key={key}>
                            <div className="avatar">
                                <img src={card.icon} alt="avatar" />
                            </div>
                            <div className="card-title">{card.title}</div>
                            <div>
                                <p className="card-desc">
                                    {card.desc}
                                </p>
                            </div>

                            <button className="card-btn">Buy now</button>

                        </div>
                    ))}

                </div>
            </div>

        </section>
    );
};

export default Hero;
