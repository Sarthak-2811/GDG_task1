import AfterHero from "../components/AfterHero";
import CarGridSection from "../components/CarGridSection";
import CarSearchSection from "../components/CarSearchSection";
import DownloadAppSection from "../components/DownloadAppSection";
import FactsInNumbersSection from "../components/FactsInNumberSection";
import FeatureListSection from "../components/FeatureListSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";

const Home = () =>{
    return(
        <>
            <Navbar/>
            <HeroSection/>
            {/* <AfterHero/> */}
            <FeatureListSection/>
            <CarGridSection/>
            <FactsInNumbersSection/>
            <DownloadAppSection/>
            <CarSearchSection/>
            <Footer/>
            
        </>
    )
}

export default Home;