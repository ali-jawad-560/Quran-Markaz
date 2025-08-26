import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import React from 'react';
import Header from './Header.jsx';
import Nav from "./Nav.jsx";
import Center from "./center.jsx";
import About from "./about.jsx"
import Services from './services.jsx';
import Experience from './experience.jsx';
import Packages from './packages.jsx';
import Instructions from './instructions.jsx';
import FreeTrial from './freeTrial.jsx';
import ContactInfo from './contactInfo.jsx';
import Footer from './footer.jsx';
function App() {

  return (
    <>
      <Header></Header>
      <Nav></Nav>
      <Center></Center>
      <About></About>
      <Services></Services>
      <Experience></Experience>
      <Packages></Packages>
      <Instructions></Instructions>
      <FreeTrial></FreeTrial>
      <ContactInfo></ContactInfo>
      <Footer></Footer>
    </>
  );
}

export default App;
