import React from "react";
import logo from '../../assets/logos/callintel.svg'
export default function HeaderSection() {
  return (
    <header class='py-5 absolute top-0 left-0 z-9 w-full'>
        <div class='container px-5 max-w-366 m-auto'>
            <div class='headerAlignment flex items-center justify-between'>
                <div class='logo'>
                    <img src={logo} alt="logo" class='w-34.75'/>
                </div>
                <div class='headermenu border rounded-xl border-[#a93276] flex gap px-6 py-3.5 items-center gap-8.75'>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Features</a>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Use Cases</a>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Pricing</a>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Resources</a>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Security</a>
                    <a class='text-base font-medium leading-5 cursor-pointer text-[#64748b] tracking-[.4px] hover:text-[#a93276]'>Contact Us</a>
                </div>
                <div class='header-button'>
                    <button class='text-[#a93276] cursor-pointer tracking-[.4px] border border-[#a93276] rounded-xl py-3.5 px-5.5 text-base font-medium leading-4 hover:bg-[#a93276] hover:text-white'>Get Started</button>
                </div>
            </div>
        </div>
    </header>
  );
}
