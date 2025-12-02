import React from 'react'
import './LastPage.css'

const LastPage = () => {
    const testimonials = [
        {
            title: "TestoBites",
            img: "./testobites.png",
            desc: `TestoBites has been a game changer when it comes to my stamina and energy levels. I can truly feel a difference in my sex drive and virility as well. Highly recommended.`,
            author: "Ryan R.",
        },
        {
            title: "Vita Renew",
            img: "./dermacare.png",
            desc: `My pain therapist recommended this product to me and I was surprised by how well it worked. I can see a marked improvement in my Skin Care.`,
            author: "Jamie Fields",
        },
        {
            title: "Nerve Freedom",
            img: "./nervefreedomt.png",
            desc: `I have been an RN for 20 years and love helping people find solutions to their health issues. NF Product is the best natural product for neuropathy pain hands down.`,
            author: "Anonymous",
        },
    ];

    return (
        <div className="initiatives-page">
            <section className="charity-banner">
                <h2>Our Charitable Initiatives</h2>
                <h1>Health Care Desk Gives Back</h1>

                <p>
                    At Health Care Desk, a portion of our profits are committed to supporting charities and
                    global health research initiatives.
                </p>

                <div className="charity-logos">
                    <div>
                        <img src='./logo1.png' alt="charity" />
                    </div>

                    <div>
                        <img src='./logo2.png' alt="charity" />
                    </div>

                    <div>
                        <img src='./logo3.png' alt="charity" />
                    </div>

                    <div>
                        <img src='./logo4.png' alt="charity" />
                    </div>

                    <div>
                        <img src='./logo5.png' alt="charity" />
                    </div>
                </div>
            </section>

            <section className="testimonial-section">
                <h1 className="testimonial-title">Verified Customer Testimonials</h1>

                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div className="testimonial-card" key={i}>
                            <div className="testimonial-img">
                                <img src={t.img} alt={t.title} />
                            </div>
                            <div>
                                <h2>{t.title}</h2>

                                <div className="stars">
                                    {Array(5).fill(0).map((_, i) => (
                                        <span key={i}>⭐</span>
                                    ))}
                                </div>

                                <p className="testimonial-desc">{t.desc}</p>
                            </div>


                            <p className="author">- {t.author}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="testimonial-footer">
                <img src="./healthdesk.png" alt="brand" className="footer-logo" />

                <button className="follow-btn">Follow Us</button>

                <div className="social-icons">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="20" fill="#2AABED" />
                        <path d="M27.7852 25.7812L28.6719 20H23.125V16.25C23.125 14.668 23.8984 13.125 26.3828 13.125H28.9062V8.20312C28.9062 8.20312 26.6172 7.8125 24.4297 7.8125C19.8594 7.8125 16.875 10.582 16.875 15.5938V20H11.7969V25.7812H16.875V39.7578C17.8945 39.918 18.9375 40 20 40C21.0625 40 22.1055 39.918 23.125 39.7578V25.7812H27.7852Z" fill="white" />
                    </svg>

                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="20" fill="#1D9BF0" />
                        <path d="M16.34 30.5502C25.21 30.5502 30.06 23.2002 30.06 16.8302C30.06 16.6202 30.06 16.4102 30.05 16.2102C30.99 15.5302 31.81 14.6802 32.46 13.7102C31.6 14.0902 30.67 14.3502 29.69 14.4702C30.69 13.8702 31.45 12.9302 31.81 11.8002C30.88 12.3502 29.85 12.7502 28.75 12.9702C27.87 12.0302 26.62 11.4502 25.23 11.4502C22.57 11.4502 20.41 13.6102 20.41 16.2702C20.41 16.6502 20.45 17.0202 20.54 17.3702C16.53 17.1702 12.98 15.2502 10.6 12.3302C10.19 13.0402 9.94997 13.8702 9.94997 14.7502C9.94997 16.4202 10.8 17.9002 12.1 18.7602C11.31 18.7402 10.57 18.5202 9.91997 18.1602C9.91997 18.1802 9.91997 18.2002 9.91997 18.2202C9.91997 20.5602 11.58 22.5002 13.79 22.9502C13.39 23.0602 12.96 23.1202 12.52 23.1202C12.21 23.1202 11.91 23.0902 11.61 23.0302C12.22 24.9502 14 26.3402 16.11 26.3802C14.46 27.6702 12.38 28.4402 10.12 28.4402C9.72997 28.4402 9.34997 28.4202 8.96997 28.3702C11.08 29.7502 13.62 30.5502 16.34 30.5502Z" fill="white" />
                    </svg>

                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="20" fill="url(#paint0_linear_0_1869)" />
                        <path fillRule="evenodd" clipRule="evenodd" d="M9.05344 19.7889C14.8838 17.2487 18.7717 15.574 20.717 14.7649C26.2712 12.4547 27.4253 12.0534 28.1776 12.0402C28.343 12.0373 28.7129 12.0783 28.9526 12.2727C29.1549 12.4369 29.2106 12.6587 29.2372 12.8143C29.2639 12.97 29.297 13.3246 29.2707 13.6017C28.9697 16.7641 27.6673 24.4386 27.0047 27.9806C26.7244 29.4794 26.1724 29.9819 25.6379 30.0311C24.4765 30.138 23.5946 29.2635 22.4696 28.5261C20.7094 27.3723 19.7149 26.654 18.0063 25.528C16.0317 24.2268 17.3118 23.5116 18.4371 22.3428C18.7316 22.0369 23.8489 17.3823 23.948 16.96C23.9603 16.9072 23.9718 16.7104 23.8549 16.6065C23.738 16.5025 23.5654 16.5381 23.4408 16.5663C23.2643 16.6064 20.4522 18.465 15.0047 22.1423C14.2065 22.6904 13.4835 22.9574 12.8358 22.9434C12.1217 22.928 10.748 22.5397 9.72685 22.2077C8.47435 21.8006 7.47888 21.5853 7.56556 20.8939C7.61071 20.5337 8.10667 20.1654 9.05344 19.7889Z" fill="white" />
                        <defs>
                            <linearGradient id="paint0_linear_0_1869" x1="20" y1="0" x2="20" y2="39.7033" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#2AABEE" />
                                <stop offset="1" stopColor="#229ED9" />
                            </linearGradient>
                        </defs>
                    </svg>

                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="40" height="40" rx="20" fill="#29A9EA" />
                        <path d="M29.376 9H10.624C10.1933 9 9.78023 9.1711 9.47567 9.47567C9.1711 9.78023 9 10.1933 9 10.624V29.376C9 29.8067 9.1711 30.2198 9.47567 30.5243C9.78023 30.8289 10.1933 31 10.624 31H29.376C29.8067 31 30.2198 30.8289 30.5243 30.5243C30.8289 30.2198 31 29.8067 31 29.376V10.624C31 10.1933 30.8289 9.78023 30.5243 9.47567C30.2198 9.1711 29.8067 9 29.376 9ZM15.5572 27.7413H12.2496V17.2347H15.5572V27.7413ZM13.9011 15.7788C13.5259 15.7766 13.1598 15.6634 12.8488 15.4534C12.5379 15.2434 12.2962 14.946 12.1541 14.5987C12.0121 14.2514 11.9761 13.8699 12.0507 13.5022C12.1253 13.1345 12.3072 12.7971 12.5733 12.5326C12.8395 12.2682 13.178 12.0885 13.5462 12.0163C13.9144 11.944 14.2957 11.9825 14.642 12.1267C14.9884 12.271 15.2842 12.5147 15.4923 12.8269C15.7003 13.1392 15.8111 13.5061 15.8108 13.8813C15.8144 14.1324 15.7673 14.3818 15.6724 14.6144C15.5776 14.847 15.4368 15.0582 15.2586 15.2352C15.0804 15.4123 14.8684 15.5517 14.6351 15.6451C14.4019 15.7384 14.1523 15.7839 13.9011 15.7788ZM27.7489 27.7504H24.4428V22.0106C24.4428 20.3178 23.7232 19.7953 22.7943 19.7953C21.8135 19.7953 20.851 20.5347 20.851 22.0533V27.7504H17.5433V17.2424H20.7242V18.6983H20.7669C21.0863 18.0521 22.2046 16.9475 23.9111 16.9475C25.7567 16.9475 27.7504 18.0429 27.7504 21.2513L27.7489 27.7504Z" fill="white" />
                    </svg>

                </div>
            </div>

        </div>
    )
}

export default LastPage