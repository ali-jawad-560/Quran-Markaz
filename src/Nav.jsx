import { useState } from 'react';
import './App.css'
function Nav() {


        const [hovered, setHovered] = useState(false)
        const styleHover = {
            backgroundColor: hovered ? '#BB2D3B' : '#5c0a0ce6'
        }

    return (
        <>
            <section class="section-1">
                <div class="d-flex justify-content-between nav-div container-flex">
                    <nav class="navbar navbar-expand-lg bg-body-tertiary bg-dark border-bottom border-body nav" data-bs-theme="dark">
                        <div class="container">
                            {/* <!-- <a class="navbar-brand" href="#">Navbar</a> --> */}
                            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown"
                                aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                                <span class="navbar-toggler-icon"></span>
                            </button>
                            <div class="collapse navbar-collapse" id="navbarNavDropdown">
                                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li class="nav-item">
                                        <a class="nav-link active" aria-current="page" href="#">Home</a>
                                    </li>
                                    <li class="nav-item">
                                        <a class="nav-link" href="#about-us">About Us</a>
                                    </li>
                                    {/* <!-- <li class="nav-item">
                                        <a class="nav-link" href="#">Blog</a>
                                    </li> --> */}
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" role="button"
                                            data-bs-toggle="dropdown" aria-expanded="false">
                                            Services
                                        </a>
                                        <ul class="dropdown-menu">
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Noorani
                                                Qaida</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Nazra</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Nazra with
                                                Tarjama Topic wise</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Tajweed o
                                                Qiraat</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Maqamaat e
                                                Quran (8 Arabic Accents)</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Tafseer e
                                                Quran</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Ahkamaat</a>
                                            </li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Masnoon
                                                Duain</a></li>
                                            <li><a class="dropdown-item" href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank">Solution to
                                                daily problems from Quran</a></li>
                                        </ul>
                                    </li>
                                    <li class="nav-item dropdown">
                                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                                            aria-expanded="false">
                                            Contact
                                        </a>
                                        <ul class="dropdown-menu">
                                            <li><a class="dropdown-item" href="https://wa.me/923400039707" target="_blank"><i
                                                class="fab fa-whatsapp icon-drop-1"></i> +92-340-0039707</a>
                                            </li>
                                            <li><a class="dropdown-item" href="mailto:info@quranmarkaz.com" target="_blank"><i
                                                class="fas fa-envelope icon-drop-2"></i> info@quranmarkaz.com</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                    <div class="div-freetrial">
                        <button class="btn btn-danger btn-lg btn-sft-1" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} style={ styleHover }>
                            <h3 class="btn-freetrial"><a href="https://forms.gle/Nh3uxv8RbxBuLcKC8" target="_blank"
                                class="btn-freetrial-a" style={{ textDecoration: "none", color: "white" }}><i class="fas fa-book-open icon-white-2"></i> Free Trial</a></h3>
                        </button>
                    </div>
                </div>
            </section></>
    )
}

export default Nav;