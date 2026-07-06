import { Footer } from "../components/Footer/Footer";
import { Header } from "../components/Header/Header";
import { Hero } from "../components/Hero/Hero";
import { Services } from "../components/Services/Services";
import { Trainers } from "../components/Trainers/Trainers";

export const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Trainers />
      <Footer />
    </>
  );
};