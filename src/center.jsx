import { useState } from "react";

function Center() {

    const [hovered1, setHovered1] = useState(false)
    const styleHover1 = {
        backgroundColor: hovered1 ? '#BB2D3B' : '#5c0a0ce6',
        marginRight: "10px"
    }

    const [hovered2, setHovered2] = useState(false)
    const styleHover2 = {
        backgroundColor: hovered2 ? '#BB2D3B' : '#5c0a0ce6'
    }

    return (
        <>
            <section>
                <div class="bg-img1">
                    <div class="container">
                        <h5 class="main-h1-1 fw-bolder"><span class="fw-bolder main-color">|</span> Online Quran Markaz</h5>
                        <h1 class="main-h1-2 fw-bolder">Quran Learning For All Persons Of</h1>
                        <h1 class="main-h1-3 fw-bolder">The World</h1>
                        <p class="para-color fw-bolder">Your journey to Quranic knowledge starts here. Join our online platform today.
                        </p>
                        <button type="button" class="btn btn-danger btn-lg btn-sft-1"  onMouseEnter={() => setHovered1(true)} onMouseLeave={() => setHovered1(false)} style={styleHover1}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                            target="_blank" style={{ textDecoration: "none", color: "white" }}>Contact Us</a></button>
                        <button type="button" class="btn btn-danger btn-lg btn-sft-1" onMouseEnter={() => setHovered2(true)} onMouseLeave={() => setHovered2(false)} style={styleHover2}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                            target="_blank" style={{ textDecoration: "none", color: "white" }}>Free Trial</a></button>
                    </div>
                </div>
            </section>
            <section>
                <div class="container wrapper d-flex services">
                    <div class="text-center flex-margin">
                        <span class="span-icon"><i class="fa-solid fa-user-group icon-white"></i></span>
                        <h3 class="flex-heading">Professional Teachers</h3>
                        <p>Learn from a team of highly qualified teachers with years of experience in Quranic education.</p>
                    </div>
                    <div class="text-center flex-margin">
                        <span class="span-icon"><i aria-hidden="true" class="fas fa-video-camera icon-white"></i></span>
                        <h3 class="flex-heading">Online Classes</h3>
                        <p>Experience the convenience of online learning with personalized Quranic instruction.</p>
                    </div>
                    <div class="text-center flex-margin">
                        <span class="span-icon"><i aria-hidden="true" class="fas fa-female icon-white"></i></span>
                        <h3 class="flex-heading">Female Teachers</h3>
                        <p>Benefit from the expertise of our highly qualified female teachers who are dedicated to guiding you on your
                            Quranic journey.</p>
                    </div>
                </div>
            </section></>
    )
}

export default Center;