import React from "react";
import HeroSection from "./heroSection.jsx";
import VoiceAiAgentsSection from "./voiceAiAgentsSection/index.jsx";
import IndustriesSection from "./industriesSection/index.jsx";
import ConversationalAiSection from "./conversationalAiSection/index.jsx";
export default function HomeSection(){
    return(
        <>
        <HeroSection/>
        <VoiceAiAgentsSection/>
        <IndustriesSection/>
        <ConversationalAiSection/>
        </>
    )
}