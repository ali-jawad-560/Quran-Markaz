import { useState } from "react";

function Packages() {

    const [hovered1, setHovered1] = useState(false)
    const styleHover1 = {
        backgroundColor: hovered1 ? '#BB2D3B' : '#5c0a0ce6'
    }

    const [hovered2, setHovered2] = useState(false)
    const styleHover2 = {
        backgroundColor: hovered2 ? '#BB2D3B' : '#5c0a0ce6'
    }

    const [hovered3, setHovered3] = useState(false)
    const styleHover3 = {
        backgroundColor: hovered3 ? '#BB2D3B' : '#5c0a0ce6'
    }

    return (
        <>
            <section>
                <div class="container text-center">
                    <h5><span class="fw-bolder main-color">|</span> OUR FEE</h5>
                    <h1>Choose a fee plan</h1>
                    <p class="fw-semibold">Invest in your spiritual growth with our competitive and value-driven fee plans.</p>
                </div>
                <div class="container wrapper d-flex justify-content-around">
                    <div class="container fee-plan">
                        <div class="container fee-border">
                            <h3>Beginner</h3>
                            {/* <!-- <h1 class="fw-bolder main-color border-heading">$50&nbsp;&nbsp;
                                <sub>/student</sub>
                            </h1> --> */}
                        </div>
                        <div class="container fee-border">
                            <p class="para-height para-height-2">Making Quranic learning accessible to all. Explore our affordable
                                Beginner plan for novice and start your
                                journey
                                today. The Beginner Plan includes:</p>
                            <ul class="fee-list">
                                <li><i class="fas fa-check main-color"></i> Noorani Qaida</li>
                                <li><i class="fas fa-check main-color"></i> Tajweed e Muqadamati (Basic phonetics)</li>
                                <li><i class="fas fa-check main-color"></i> Nazra (Para 30 & Para 1)</li>
                                <li><i class="fas fa-check main-color"></i> Deeniyat</li>
                                <li><i class="fas fa-check main-color"></i> Assessment</li>
                            </ul>
                            <div class="text-center container">
                                <button class="btn btn-danger btn-lg btn-bottom" onMouseEnter={() => setHovered1(true)} onMouseLeave={() => setHovered1(false)} style={styleHover1}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                                    target="_blank" style={{ textDecoration: "none", color: "white" }}>Get Started</a></button>
                            </div>
                        </div>
                    </div>
                    <div class="container fee-plan">
                        <div class="container fee-border">
                            <h3>Intermediate</h3>
                            {/* <!-- <h1 class="fw-bolder main-color border-heading">$100&nbsp;&nbsp;
                                <sub>/student</sub>
                            </h1> --> */}
                        </div>
                        <div class="container fee-border">
                            <p class="para-height-2">Enhance your Quranic skills with our Intermediate plan. Improve recitation, learn
                                Tajweed, and deepen your
                                understanding of the Quran.
                                The Intermediate Plan includes:</p>
                            <ul class="fee-list">
                                <li><i class="fas fa-check main-color"></i> Nazra</li>
                                <li><i class="fas fa-check main-color"></i> Nazra with Tajweed Makharij</li>
                                <li><i class="fas fa-check main-color"></i> Nazra with Tarjama Topic Wise (Para 30)</li>
                                <li><i class="fas fa-check main-color"></i> Deeniyat</li>
                                <li><i class="fas fa-check main-color"></i> Assessment</li>
                            </ul>
                            <div class="text-center container">
                                <button class="btn btn-danger btn-lg btn-bottom btn-top" onMouseEnter={() => setHovered2(true)} onMouseLeave={() => setHovered2(false)} style={styleHover2}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                                    target="_blank" style={{ textDecoration: "none", color: "white" }}>Get Started</a></button>
                            </div>
                        </div>
                    </div>
                    <div class="container fee-plan">
                        <div class="container fee-border">
                            <h3>Advanced</h3>
                            {/* <!-- <h1 class="fw-bolder main-color border-heading">$150&nbsp;&nbsp;
                                <sub>/student</sub>
                            </h1> --> */}
                        </div>
                        <div class="container fee-border">
                            <p class="para-height-2">Deepen your Quranic understanding with our Advanced plan. Master fluent recitation
                                and explore the profound
                                wisdom of the Quran. The Advanced Plan includes:</p>
                            <ul class="fee-list">
                                <li><i class="fas fa-check main-color"></i> Nazra complete and also with Tarjama Topic Wise</li>
                                <li><i class="fas fa-check main-color"></i> Tajweed o Qiraat</li>
                                <li><i class="fas fa-check main-color"></i> 7 Qiraat Accent</li>
                                <li><i class="fas fa-check main-color"></i> Deeniyat</li>
                                <li><i class="fas fa-check main-color"></i> Assessment</li>
                            </ul>
                            <div class="text-center container">
                                <button class="btn btn-danger btn-lg btn-bottom" onMouseEnter={() => setHovered3(true)} onMouseLeave={() => setHovered3(false)} style={styleHover3}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                                    target="_blank" style={{ textDecoration: "none", color: "white" }}>Get Started</a></button>
                            </div>
                        </div>
                    </div>
                </div>
                {/* </div> */}
            </section >
        </>
    )
}

export default Packages;