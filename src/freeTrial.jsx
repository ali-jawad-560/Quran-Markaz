import { useState } from "react";

function FreeTrial() {

    const [hovered, setHovered] = useState(false)
    const styleHover = {
        backgroundColor: hovered ? '#BB2D3B' : '#5c0a0ce6'
    }

    return (
        <>
            <div class="container-flex bg-img2">
                <div class="container div-sft">
                    <h3 class="sft-heading">Lets Start Online</h3>
                    <h3 class="sft-heading">Quran Learning</h3>
                    <div class="container btn-sft">
                        <button class="btn btn-danger btn-lg btn-bottom" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={styleHover}><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8"
                            target="_blank" style={{ textDecoration: "none", color: "white" }}>Start Free Trial</a></button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FreeTrial;