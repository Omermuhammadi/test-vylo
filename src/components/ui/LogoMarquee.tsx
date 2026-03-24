'use client';

import Image from 'next/image';

export default function LogoMarquee() {
  const logos = [
    { name: "Awwwards", logo: "/assets/images/6796cbd90e91519a09b8b326_awwwards.svg" },
    { name: "FWA", logo: "/assets/images/6796cbd9401c4b4e8378786d_fwa.svg" },
    { name: "CSSDA", logo: "/assets/images/6796cbd97af8fb6fc9bbb4c6_cssda.svg" },
    { name: "Yahoo", logo: "/assets/logos/yahoo.svg" },
    { name: "BCG", logo: "/assets/logos/bcg.svg" },
    { name: "Mural", logo: "/assets/logos/mural.svg" },
    { name: "Google", logo: "/assets/images/679b97202d2e093f2a48876a_goologo-onLight.svg" },
    { name: "Deel", logo: "/assets/images/679b89a37dd20bc1a6b9c8da_deelogo-onLight.svg" },
    { name: "BASF", logo: "/assets/images/666359ba3497cf06ff9e8f71_633c14899b819b7aafbbcde1_627a8da607be73fd13e76134_basf.svg" },
  ];

  return (
    <div className="relative overflow-hidden py-10 md:py-12 bg-white border-y border-gray-100/50">
      <style>{`
        @keyframes marquee-infinite {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee-infinite {
          display: flex;
          width: fit-content;
          animation: marquee-infinite 30s linear infinite;
          gap: 2.5rem;
        }
        .marquee-item {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 25px;
          min-width: 120px;
        }
      `}</style>
      
      <div className="animate-marquee-infinite">
        {/* First set of logos */}
        <div className="flex items-center gap-[2.5rem]">
          {logos.map((logo, i) => (
            <div key={`first-${i}`} className="marquee-item">
              <Image 
                src={logo.logo} 
                alt={`${logo.name} logo`} 
                width={160} 
                height={25} 
                className="h-full w-auto object-contain opacity-60 hover:opacity-100 transition-all duration-500 grayscale hover:grayscale-0"
              />
            </div>
          ))}
        </div>
        {/* Second set of logos for seamless loop */}
        <div className="flex items-center gap-[2.5rem]">
          {logos.map((logo, i) => (
            <div key={`second-${i}`} className="marquee-item">
              <Image 
                src={logo.logo} 
                alt={`${logo.name} logo`} 
                width={160} 
                height={25} 
                className="h-full w-auto object-contain opacity-60 hover:opacity-100 transition-all duration-500 grayscale hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
