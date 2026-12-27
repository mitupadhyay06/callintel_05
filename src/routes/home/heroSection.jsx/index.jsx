import React from "react";
import Marquee from "react-fast-marquee";
import pipe from "../../../assets/logos/pipe.svg";
import cloud from "../../../assets/logos/cloud.svg";
import hubsport from "../../../assets/logos/hubsport.svg";
import aws from "../../../assets/logos/aws.svg";
import zoom from "../../../assets/logos/zoom.svg";
import lineimage from "../../../assets/images/line-icon.png";
import aiIcon from "../../../assets/images/ai-icon.svg";
import staricon from "../../../assets/images/star-icon.svg";
import mainimg from "../../../assets/images/hero-img.png";
import phone from "../../../assets/logos/phone-call.svg";
import voiceicon from "../../../assets/logos/voice-line.svg";
import whatsapp2 from "../../../assets/logos/whatsapp2.svg";
export default function HeroSection() {
  return (
    <div class="herosection pt-40 pl-5 relative max-w-366 m-auto">
      <div class="herobanner grid grid-cols-[680px_1fr] gap-10 items-center">
        <div class="herobanner-griditems">
          <div class="herobanner-text pb-15">
            <h1 class="text-[#020817] max-w-150 text-6xl font-extrabold leading-17.5 mb-5 font-outfit">
              Transform Every Call Into Revenue-Driving Intelligence
            </h1>
            <p class="text-[#64748b] mb-7.5 text-[22px] font-medium leading-8.5 font-inter">
              CallIntel's smart AI voice agents manage your inbound and outbound
              calls, qualify leads 24 hours a day, and expedite your sales cycle
              via advanced phone call automation software.
            </p>
            <div class="buttonAlignment items-center gap-5 pb-15 flex">
              <div>
                <button
                  class="cursor-pointer tracking-[.4px] rounded-xl py-3.5
                    px-5.5 text-base font-medium leading-4 bg-[#762854] text-white border border-[#a93276] transition-transform duration-100 hover:scale-[1.05]"
                >
                  Book Demo
                </button>
              </div>
              <div>
                <button
                  class="cursor-pointer tracking-[.4px] rounded-xl py-3.5
                    px-5.5 text-base font-medium leading-4 border border-[#a93276] text-[#a93276] transition-transform duration-100 hover:scale-[1.05]"
                >
                  Get Started Free
                </button>
              </div>
            </div>
          </div>
          <div class="w-full max-w-1/2 pb-10 absolute bottom-0 left-0 overflow-hidden">
            <div class="flex flex-row relative animate-marquee">
              <img src={pipe} alt="pipe" class="pr-15" />
              <img src={cloud} alt="cloud" class="pr-15" />
              <img src={hubsport} alt="hubsport" class="pr-15" />
              <img src={aws} alt="aws" class="pr-15" />
              <img src={zoom} alt="zoom" class="pr-15" />
              <img src={pipe} alt="pipe" class="pr-15" />
              <img src={cloud} alt="cloud" class="pr-15" />
              <img src={hubsport} alt="hubsport" class="pr-15" />
              <img src={aws} alt="aws" class="pr-15" />
              <img src={zoom} alt="zoom" class="pr-15" />
              <img src={pipe} alt="pipe" class="pr-15" />
              <img src={cloud} alt="cloud" class="pr-15" />
              <img src={hubsport} alt="hubsport" class="pr-15" />
              <img src={aws} alt="aws" class="pr-15" />
              <img src={zoom} alt="zoom" class="pr-15" />
            </div>
          </div>
        </div>
        <div class="rightSection h-full relative">
          <div class="mainimg">
            <img src={mainimg} alt="mainimg" />
          </div>
          <div class="callnowbtn absolute top-[32%] left-[24%] animate-callnow">
            <button class="flex gap-2.5 bg-[#742853] text-white cursor-pointer border border-[#a93276] rounded-[999px] items-center py-3.5 px-6 text-lg font-medium tracking-[.5px]">
              <img src={phone} alt="phone" class="w-6" />
              <span>Call Now</span>
            </button>
          </div>
          <div class="lineimg absolute top-[5%] right-[10%] animate-lineicon">
            <img src={lineimage} alt="lineimage" />
          </div>
          <div class="aiicon absolute top-[22%] right-[18%] w-15 animate-Aiicon">
            <img src={aiIcon} alt="aiIcon" />
          </div>
          <div class="staricon absolute top-[37%] right-[10%]">
            <img src={staricon} alt="staricon" />
          </div>
          <div class="voiceicon absolute top-[60%] left-[2%] opacity-55 animate-voiceicon">
            <img src={voiceicon} alt="voiceicon" />
          </div>
        </div>
      </div>
      {/* <div class="whatsapplogo bottom-8 right-5 w-13 fixed z-10">
        <span class="hidden">Chat With Us</span>
        <img src={whatsapp} alt="whatsapp" />
      </div> */}
      <div class="cursor-pointer text-white bg-[#25d366] rounded-[99px] items-center justify-center w-13 h-13 flex fixed bottom-6 right-6 overflow-hidden z-10">
        <div class="items-center w-full h-full pr-3.5 flex justify-end">
          <span class="hidden">Chat With Us</span>
          <div>
            <img src={whatsapp2} alt="whatsapp" />
          </div>
        </div>
      </div>
    </div>
  );
}
