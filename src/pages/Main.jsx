import React from "react";
import '../components/buttonc';
import '../components/hover';
import '../components/flexc';
import '../components/foot';
import '../components/slider';
import HoverImageComponent from "../components/hover";
import Slider from "../components/slider";
import FlexComponent from "../components/flexc";
import ImageSwitcher from "../components/buttonc";
function Main(){
    return(
        <>
        <HoverImageComponent/>
        <ImageSwitcher/>
        <FlexComponent/>
        <Slider/>
        </>
    );
}
export default Main;