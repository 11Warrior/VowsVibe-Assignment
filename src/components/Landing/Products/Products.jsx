import React from 'react'
import './Products.css'

const Products = () => {
    const products = [
        {
            title: "Dent Pure",
            img: "./Dentpure.png",
            stars: 5
        },
        {
            title: "True Fem",
            img: "./Truefem.png",
            stars: 5
        },
        {
            title: "Vita Renew",
            img: "./Vitarenew.png",
            stars: 5
        },
        {
            title: "ProstaZen",
            img: "./prostagen.png",
            stars: 5
        },
        {
            title: "Nerve Freedom",
            img: "./nervefreedom.png",
            stars: 5
        },
    ];

    return (
        <section className='products'>
            <h1>Our Best Sellers</h1>

            <p>
                Formulated with science-backed all-natural ingredients, our unique
                supplements support holistic health, healing & wellness.
            </p>


            <div className="tags">
                <span>Results-Driven</span>
                <span>|All-Natural</span>
                <span>|Non-GMO</span>
                <span>|Cruelty-Free</span>
            </div>

            <div className='product-cards'>
                {
                    products.map((prod, key) => (
                        <div className='product-card' key={key}>
                            <div className='product-card-image'>
                                <img src={prod.img} alt="" />
                            </div>

                            <div className='product-card-lower'>
                                <h2>{prod.title}</h2>

                                <div className='stars'>
                                    {
                                        Array(prod.stars).fill(0).map((_, i) => (
                                            <span key={i}>⭐</span>
                                        ))
                                    }
                                </div>

                                <div className='product-card-button'>
                                    <button className='btn'>Shop Now</button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

            <div className='flyer'>
                <div className='flyer-content'>
                    <div className='flyer-top'>
                        <h1>A Brand That You Can Trust</h1>
                        <p>Our results-driven supplements are made with premium & safe ingredients</p>
                    </div>

                    <div className='flyer-bottom'>
                        <div className='brand'>
                            <div className='brand-image'>
                                <img src="./natural.png" alt="" />
                                <h3>All Natural</h3>
                            </div>
                        </div>

                        <div className='brand'>
                            <div className='brand-image'>
                                <img src="./rabbit.png" alt="" />
                                <h3>Cruelty-Free</h3>
                            </div>
                        </div>

                        <div className='brand'>
                            <div className='brand-image'>
                                <img src="./90days.png" alt="" />
                                <h3>Money-back <br /> Guarantee</h3>
                            </div>
                        </div>

                        <div className='brand'>
                            <div className='brand-image'>
                                <img src="./heartwithhand.png" alt="" />
                                <h3>Giving back</h3>
                            </div>
                        </div>

                        <div className='brand'>
                            <div className='brand-image'>
                                <img src="./dna.png" alt="" />
                                <h3>Non-GMO</h3>
                            </div>
                        </div>
                    </div>


                </div>
            </div>

        </section>
    )
}

export default Products