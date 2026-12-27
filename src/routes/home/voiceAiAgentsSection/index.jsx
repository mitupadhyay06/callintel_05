import React from "react";
import customer from '../../../assets/images/customer.png'
import testagent from '../../../assets/images/test-agent.png'
import support from '../../../assets/images/support.png'
export default function VoiceAiAgentsSection() {
  return (
    <div class="VoiceAiAgents bg-black rounded-3xl py-22.5 relative overflow-hidden">
      <div class="container px-5 max-w-366 m-auto">
        <div class="voiceAiAgents-relative relative">
            <div class='voiceAiAgents-text pb-15'>
                <h2 class='text-white text-center text-[55px] font-extrabold leading-16.25 mb-5 font-outfit'>Human - Like AI Voice Agents by CallIntel</h2>
                <p class='text-white text-center max-w-227.75 m-auto text-[22px] font-normal leading-8.5 font-inter'>Replace your outdated IVR with our voice-AI assistant that operates without interruption. Our AI call center software automates calls, schedules appointments, answers customer questions, and much more.</p>
            </div>
            <div class='voiceAiAgents-grid grid grid-cols-3 gap-25'>
                <div><img src={customer} alt="customer"/></div>
                <div><img src={testagent} alt="testagent"/></div>
                <div><img src={support} alt="support"/></div>
            </div>
        </div>
      </div>
    </div>
  );
}
