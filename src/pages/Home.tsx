import { About } from "../components/About/About";
// import { BodyTreatments } from "../components/BodyTreatments/BodyTreatments";
import { Footer } from "../components/Footer/Footer";
import { Header } from "../components/Header/Header";
import { Hero } from "../components/Hero/Hero";
import { Services } from "../components/Services/Services";
import { Trainers } from "../components/Trainers/Trainers";
import { Promo } from "../components/Promo/Promo";
import { ScheduleBanner } from "../components/ScheduleBanner/ScheduleBanner";
import { MainCTA } from "../components/MainCTA/MainCTA";

export const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Promo />
      <MainCTA />
      <Services />
      <ScheduleBanner />
      {/* <BodyTreatments /> */}
      <Trainers />
      <Footer />
    </>
  );
};