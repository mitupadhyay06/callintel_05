import React from "react";
import restaurant from "../../../assets/logos/restaurant1.svg";
import healthcare from '../../../assets/logos/healthcare.svg';
import ecommerce from '../../../assets/logos/ecommerce.svg';
import others from '../../../assets/logos/others.svg';
import restaurantimg from "../../../assets/images/restaurant.png";
import sparkle from "../../../assets/logos/star.svg";
export default function IndustriesSection() {
  return (
    <div class="industriesSection py-22.5">
      <div class="container px-5 max-w-366 m-auto">
        <div class="industriesSection-text pb-17.5">
          <h2 class="text-[#020817] text-center text-[55px] font-extrabold leading-16.25 mb-3.75 font-outfit">
            CallIntel - 100+ Use Cases Operating Across 20+ Industries
          </h2>
          <p class="text-[#64748b] text-center text-[22px] font-normal leading-8.5 font-inter">
            CallIntel's AI voice agents operate 24/7 to automate calls,
            streamline operations, and improve customer experiences for everyone
            from receptionists to call centers. Our automatic phone call
            software and AI call center software save businesses time, cut
            costs, and improve efficiency across different industries.
          </p>
        </div>
        <div class="industriesSection-grid grid grid-cols-[190px_400px_1fr] gap-20">
          <div class="industriesSection-gridItems">
            <div class="allListAlignment sticky top-30">
              <div class="items cursor-pointer border-b border-[#020817] border-dashed grid grid-cols-[24px_1fr] gap-3 py-5">
                <img src={restaurant} alt="restaurant"/>
                <span class='text-[#64748b] text-[20px] leading-7.5 font-medium hover:text-[#a93276]'>Restaurant</span>
              </div>
              <div class="items cursor-pointer border-b border-[#020817] border-dashed grid grid-cols-[24px_1fr] gap-3 py-5">
                <img src={healthcare} alt="healthcare"/>
                <span class='text-[#64748b] text-[20px] leading-7.5 font-medium hover:text-[#a93276]'>HealthCare</span>
              </div>
              <div class="items cursor-pointer border-b border-[#020817] border-dashed grid grid-cols-[24px_1fr] gap-3 py-5">
                <img src={ecommerce} alt="ecommerce"/>
                <span class='text-[#64748b] text-[20px] leading-7.5 font-medium hover:text-[#a93276]'>Ecommerce</span>
              </div>
              <div class="items cursor-pointer border-b border-[#020817] border-dashed grid grid-cols-[24px_1fr] gap-3 py-5">
                <img src={others} alt="others"/>
                <span class='text-[#64748b] text-[20px] leading-7.5 font-medium hover:text-[#a93276]'>Others</span>
              </div>
            </div>
          </div>
          <div class="industriesSection-gridItems">
            <div class="imageWrapper h-100 sticky top-25">
              <img src={restaurantimg} alt="restaurantimg" />
            </div>
          </div>
          <div class="industriesSection-gridItems">
            <div class="detailsBox bg-[#f2f4f7] rounded-lg mb-7.5 py-8.75 px-7.5 cursor-default">
              <h3 class="text-[#020817] tracking-[.38px] mb-3 text-[38px] font-bold leading-12 font-outfit">
                Restaurant AI Voice Agents
              </h3>
              <p class="text-[#64748b] mb-2.5 text-[20px] leading-8.5 font-inter">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div class="allIconTextAlignment">
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center pt-5">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
              </div>
            </div>
            <div class="detailsBox bg-[#f2f4f7] rounded-lg mb-7.5 py-8.75 px-7.5 cursor-default">
              <h3 class="text-[#020817] tracking-[.38px] mb-3 text-[38px] font-bold leading-12 font-outfit">
                Restaurant AI Voice Agents
              </h3>
              <p class="text-[#64748b] mb-2.5 text-[20px] leading-8.5 font-inter">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div class="allIconTextAlignment">
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center pt-5">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
              </div>
            </div>
            <div class="detailsBox bg-[#f2f4f7] rounded-lg mb-7.5 py-8.75 px-7.5 cursor-default">
              <h3 class="text-[#020817] tracking-[.38px] mb-3 text-[38px] font-bold leading-12 font-outfit">
                Restaurant AI Voice Agents
              </h3>
              <p class="text-[#64748b] mb-2.5 text-[20px] leading-8.5 font-inter">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div class="allIconTextAlignment">
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center pt-5">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
              </div>
            </div>
            <div class="detailsBox bg-[#f2f4f7] rounded-lg mb-7.5 py-8.75 px-7.5 cursor-default">
              <h3 class="text-[#020817] tracking-[.38px] mb-3 text-[38px] font-bold leading-12 font-outfit">
                Restaurant AI Voice Agents
              </h3>
              <p class="text-[#64748b] mb-2.5 text-[20px] leading-8.5 font-inter">
                AI voice agents streamline restaurant operations, handling
                reservations, inquiries, and support 24/7 while saving staff
                time and enhancing the customer experience.
              </p>
              <div class="allIconTextAlignment">
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center py-5 border-b border-[#64748b] border-dashed">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
                <div class="icontext grid grid-cols-[24px_1fr] gap-3.25 items-center pt-5">
                  <img src={sparkle} alt="sparkle" />
                  <span class="text-[#64748b] text-lg font-inter">
                    Personalized Table Booking - AI books tables for customers
                    with exact details.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
