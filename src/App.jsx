import { useRef } from "react";
import Header from "./Components/Header";
import AboutUs from "./Components/AboutUs";
import OurServices from "./Components/OurServices";
import Form from "./Components/Form";
import Footer from "./Components/Footer";

function App() {
  const aboutUsRef = useRef(null);
  const servicesRef = useRef(null);
  const galleryRef = useRef(null);
  const keyServicesRef = useRef(null);
  const contactRef = useRef(null);

  const refs = { aboutUsRef, servicesRef, galleryRef, keyServicesRef, contactRef };

  return (
    <>
      <Header refs={refs} />
      <div ref={aboutUsRef}><AboutUs /></div>
      <OurServices servicesRef={servicesRef} galleryRef={galleryRef} keyServicesRef={keyServicesRef} />
      <div ref={contactRef}><Form /></div>
      <Footer />
    </>
  );
}

export default App;
