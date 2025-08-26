import './App.css'
function Header() {
    return (
        <>
            <header>
    <div class="header-div">
      <div class="container wrapper d-flex justify-content-between align-items-center">
        <div>
          <p class="verse para-margin">(١)اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</p>
        </div>
        <div>
          {/* <a href="" class="icon-white"><i class="fab fa-facebook"></i></a> */}
          <a href="https://wa.me/923400039707" target="_blank" class="icon-head"><i class="fab fa-whatsapp"></i></a>
          <a class="icon-head"><i class="fas fa-video-camera"></i></a>
          <a class="icon-head"><i class="bi bi-microsoft-teams"></i></a>
        </div>
      </div>
    </div>
    <div class=" container">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <img src="/images/logos/Quran_Markaz_top.png" alt="Quran" class="img-fluid" />
        </div>
        <div class="d-flex wrapper">
          <div>
            <a href="https://wa.me/923400039707" target="_blank" class="head-icon"><i
                class="fab fa-whatsapp head-icon-wa"></i></a>
          </div>
          <div>
            <h6><a href="https://wa.me/923400039707" target="_blank" class="chat-color">+92-340-0039707</a></h6>
            <h6><a href="mailto:info@quranmarkaz.com" target="_blank" class="email-color">info@quranmarkaz.com</a></h6>
          </div>
        </div>
      </div>
    </div>
  </header>
        </>
    )
}

export default Header;