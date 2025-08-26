function ContactInfo() {
    return (
        <>
            <div class="container-fluid end-div">
                <div class="container wrapper wrapper-end d-flex justify-content-evenly align-items-center">
                    <div class="container">
                        <img src="images/logos/Quran_Markaz_bottom.png" alt="Quran" class="img-fluid" />
                        <p class="end-text ">Increase your faith and understanding of Islam with our online Quran courses.</p>
                        <div class="container end-text">
                            {/* <!-- <a href="" class="main-color"><i class="fab fa-facebook"></i></a> --> */}
                            <a href="https://wa.me/923400039707" target="_blank" class="icon-end"><i class="fab fa-whatsapp"></i></a>
                            <a class="icon-end"><i class="fas fa-video-camera"></i></a>
                            <a class="icon-end"><i class="bi bi-microsoft-teams"></i></a>
                            {/* <!-- <a href="" class="main-color"><i class="fab fa-youtube"></i></a> --> */}
                        </div>
                    </div>
                    <div class="container div-end">
                        <h4 class="end-text">Markaz Services</h4>
                        <p class="end-text">__________</p>
                        <ul class="end-list">
                            <li class="end-text"><i class="fas fa-long-arrow-alt-right"></i> Noorani Qaida</li>
                            <li class="end-text"><i class="fas fa-long-arrow-alt-right"></i> Nazra</li>
                            <li class="end-text"><i class="fas fa-long-arrow-alt-right"></i> Tajweed o Qiraat</li>
                            <li class="end-text"><i class="fas fa-long-arrow-alt-right"></i> Tafseer e Quran</li>
                        </ul>
                    </div>
                    <div class="container div-end">
                        <h4 class="end-text">Contact Info</h4>
                        <p class="end-text">__________</p>
                        <ul class="end-list">
                            <li class="end-text"><i class="fas fa-phone"></i> +92-340-0039707</li>
                            <li class="end-text"><i class="fas fa-globe"></i> info@quranmarkaz.com</li>
                            {/* <!-- <li class="end-text"><i class="fas fa-clock"></i> Mon - Sat 09:00 - 17:00</li> --> */}
                        </ul>
                    </div>
                    {/* <!-- <div style="border: 5px solid white;" class="container">
        <h4>Subscribe Now</h4>
        <p>__________</p>
        <button class="btn btn-success btn-lg">Subscribe Now</button>
      </div> --> */}
                </div>
            </div>
        </>
    )
}

export default ContactInfo;