import { useState } from "react";

function About() {

    const [hovered, setHovered] = useState(false)
    const styleHover = {
        backgroundColor: hovered ? '#BB2D3B' : '#5c0a0ce6'
    }

    return (
        <>
            <section>
                <div class="container wrapper d-flex justify-content-evenly">
                    <div class="container">
                        <h5 id="about-us"><span class="fw-bolder main-color">|</span> ABOUT US</h5>
                        <h1>Best Online Quran</h1>
                        <h1>Markaz</h1>
                        <p class="text-left">Discover the beauty of the Quran with our comprehensive online markaz. Learn at your own
                            pace with personalized lessons from our certified teachers. Join a global community of learners and immerse
                            yourself in the rich traditions of Islamic studies. Whether you're a beginner or seeking to deepen your
                            understanding, our tailored curriculum and supportive environment will guide you on your spiritual journey.
                        </p>
                        <p class="text-left">Our online Quran markaz offers a comprehensive curriculum designed to cater to learners of
                            all
                            levels. Learn to read, recite, and understand the Quran with the guidance of our experienced teachers. Our
                            interactive platform provides a rich learning experience, complete with audio-visual aids and engaging
                            exercises.
                        </p>
                        <button type="button" class="btn btn-danger btn-lg btn-section" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={styleHover}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                            target="_blank" style={{ textDecoration: "none", color: "white" }}>Contact Us</a></button>
                    </div>
                    <div>
                        <img src="./images/ss-img-4.jpg" alt="Recitation" class="img-fluid" />
                    </div>
                    {/* <!-- <div>
          <img src="./images/ss-img-3.jpg" alt="Recitation" />
        </div> --> */}
                </div>
            </section>
        </>
    )
}

export default About;