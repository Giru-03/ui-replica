import { useState } from 'react';

import ChevronLeftIcon from './Icons/ChevronLeftIcon';
import ChevronRightIcon from './Icons/ChevronRightIcon';

const GalleryWidget = () => {
  const [images, setImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const imagesPerPage = 3;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const file = files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === 'string') {
          setImages((prev) => {
            const newImages = [...prev, result];
            setCurrentIndex(Math.max(0, newImages.length - imagesPerPage));
            return newImages;
          });
        }
      };
      reader.readAsDataURL(file);
    }
    e.target.value = ''; 
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    const maxIndex = images.length - imagesPerPage;
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

const renderGallery = () => {
  const items = [];

  
  images.forEach((src, index) => {
    items.push(
      <div key={`image-${index}`} className="w-1/3 shrink-0 px-2 py-2 relative overflow-visible"> 
        <div className="relative w-full h-full"> 
          <img
            src={src}
            alt="Uploaded image"
            className="
              block w-full h-full rounded-2xl object-cover
              grayscale transition-all duration-300 ease-in-out
              hover:grayscale-0
              hover:scale-110
              hover:-rotate-2
              hover:-translate-y-1
              hover:translate-x-1
              hover:shadow-[0_0_12px_rgba(0,0,0,1)] 
              origin-center 
            "
            onError={(e) => {
              const img = e.currentTarget;
              img.outerHTML = `<div class="rounded-2xl aspect-square bg-zinc-700/50 border border-zinc-600/50 flex items-center justify-center text-xs text-zinc-400 p-2 w-full h-full">Image Error</div>`;
            }}
          />
        </div>
      </div>
    );
  });

  
  const emptySlotsNeeded = Math.max(0, imagesPerPage - images.length);
  for (let i = 0; i < emptySlotsNeeded; i++) {
    items.push(
      <div key={`empty-${i}`} className="w-1/3 shrink-0 px-2 py-2">
        <div className="rounded-2xl aspect-square bg-zinc-700/50 border border-zinc-600/50 w-full h-full"></div>
      </div>
    );
  }

  return items;
};

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = images.length <= imagesPerPage || currentIndex >= images.length - imagesPerPage;

  return (
    <div className="relative bg-[#363C43] rounded-[18.8904px] py-2 sm:py-3 border border-zinc-700/50 backdrop-blur-sm shadow-[5.67px_5.67px_3.78px_rgba(0,0,0,0.4)] grid grid-cols-[auto_1fr_auto] gap-3">
      <div className="flex flex-col justify-start items-center gap-23 py-1 pl-3 h-full">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.3846 18C13.3846 18.2738 13.3034 18.5415 13.1513 18.7692C12.9991 18.9969 12.7829 19.1744 12.5299 19.2792C12.2769 19.384 11.9985 19.4114 11.7299 19.358C11.4613 19.3046 11.2146 19.1727 11.0209 18.9791C10.8273 18.7854 10.6954 18.5387 10.642 18.2701C10.5886 18.0015 10.616 17.7231 10.7208 17.4701C10.8256 17.2171 11.0031 17.0009 11.2308 16.8487C11.4585 16.6966 11.7262 16.6154 12 16.6154C12.3672 16.6154 12.7194 16.7613 12.9791 17.0209C13.2387 17.2806 13.3846 17.6328 13.3846 18ZM12 5.53846C9.45462 5.53846 7.38462 7.40192 7.38462 9.69231V10.1538C7.38462 10.3987 7.48187 10.6334 7.65498 10.8066C7.82809 10.9797 8.06288 11.0769 8.3077 11.0769C8.55251 11.0769 8.7873 10.9797 8.96041 10.8066C9.13352 10.6334 9.23077 10.3987 9.23077 10.1538V9.69231C9.23077 8.42308 10.4735 7.38461 12 7.38461C13.5265 7.38461 14.7692 8.42308 14.7692 9.69231C14.7692 10.9615 13.5265 12 12 12C11.7552 12 11.5204 12.0972 11.3473 12.2704C11.1742 12.4435 11.0769 12.6783 11.0769 12.9231V13.8462C11.0769 14.091 11.1742 14.3258 11.3473 14.4989C11.5204 14.672 11.7552 14.7692 12 14.7692C12.2448 14.7692 12.4796 14.672 12.6527 14.4989C12.8258 14.3258 12.9231 14.091 12.9231 13.8462V13.7631C15.0277 13.3765 16.6154 11.6977 16.6154 9.69231C16.6154 7.40192 14.5454 5.53846 12 5.53846ZM24 12C24 14.3734 23.2962 16.6934 21.9776 18.6668C20.6591 20.6402 18.7849 22.1783 16.5922 23.0865C14.3995 23.9948 11.9867 24.2324 9.65892 23.7694C7.33115 23.3064 5.19295 22.1635 3.51472 20.4853C1.83649 18.807 0.693605 16.6689 0.230582 14.3411C-0.232441 12.0133 0.00519941 9.60051 0.913451 7.4078C1.8217 5.21508 3.35977 3.34094 5.33316 2.02236C7.30655 0.703788 9.62663 0 12 0C15.1816 0.00335979 18.2319 1.26872 20.4816 3.51843C22.7313 5.76814 23.9966 8.81843 24 12ZM22.1538 12C22.1538 9.99176 21.5583 8.02861 20.4426 6.35882C19.3269 4.68903 17.7411 3.38759 15.8857 2.61907C14.0303 1.85055 11.9887 1.64947 10.0191 2.04126C8.04943 2.43305 6.24019 3.40011 4.82015 4.82015C3.40011 6.24019 2.43305 8.04943 2.04126 10.0191C1.64947 11.9887 1.85055 14.0303 2.61907 15.8857C3.38759 17.7411 4.68904 19.3269 6.35883 20.4426C8.02862 21.5583 9.99176 22.1538 12 22.1538C14.692 22.1508 17.2729 21.08 19.1765 19.1765C21.08 17.2729 22.1508 14.692 22.1538 12Z" fill="url(#paint0_linear_1_107)"/>
          <defs>
          <linearGradient id="paint0_linear_1_107" x1="19.5" y1="27.5" x2="3.5" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4A4E54"/>
          <stop offset="1" stopColor="#A3ADBA"/>
          </linearGradient>
          </defs>
        </svg>
        <svg width="22" height="29" viewBox="0 0 24 31" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        <rect x="10.6878" width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        <rect y="10.6878" width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        <rect x="10.6878" y="10.6878" width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        <rect y="21.3757" width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        <rect x="10.6878" y="21.3757" width="9.31217" height="9.31217" rx="1.16402" fill="#4A4E54"/>
        </svg>

      </div>
      <div className="flex flex-col w-[93.5%]">
      
      <div className="flex items-center justify-between">
        <button className="bg-[#171717] text-white rounded-2xl lg:px-8 sm:px-6 px-4 lg:py-3 sm:py-2 py-1  font-['Poppins'] not-italic font-medium lg:text-[18px] md:text-[14px] leading-[30px] shadow-[inset_0px_4px_10px_2px_rgba(0,0,0,0.25)]">
          Gallery
        </button>
        <div className="flex items-center space-x-2">
          <label className="text-zinc-300 bg-[rgba(255,255,255,0.03)] rounded-[104px] px-4 py-2 sm:px-6 sm:py-3 mr-2 sm:mr-7 text-[8px] sm:text-xs font-semibold transition-colors cursor-pointer shadow-[-0.5px_-0.5px_6.9px_rgba(255,255,255,0.25),9px_10px_7.1px_rgba(0,0,0,0.4),inset_0px_0px_48.9064px_rgba(255,255,255,0.05),inset_0px_3.26043px_3.26043px_rgba(255,255,255,0.15)] backdrop-blur-[52.28px] hover:bg-[rgba(255,255,255,0.05)] flex flex-row items-center justify-center gap-1">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.03226 8.82056C4.03226 9.02108 4.11191 9.21338 4.2537 9.35517C4.39549 9.49696 4.58779 9.57661 4.78831 9.57661C4.98882 9.57661 5.18113 9.49696 5.32291 9.35517C5.4647 9.21338 5.54435 9.02108 5.54435 8.82056V5.54435H8.82056C9.02108 5.54435 9.21338 5.4647 9.35517 5.32291C9.49696 5.18113 9.57661 4.98882 9.57661 4.78831C9.57661 4.58779 9.49696 4.39549 9.35517 4.2537C9.21338 4.11191 9.02108 4.03226 8.82056 4.03226H5.54435V0.756048C5.54435 0.555532 5.4647 0.363228 5.32291 0.221441C5.18113 0.0796549 4.98882 0 4.78831 0C4.58779 0 4.39549 0.0796549 4.2537 0.221441C4.11191 0.363228 4.03226 0.555532 4.03226 0.756048V4.03226H0.756048C0.555532 4.03226 0.363228 4.11191 0.221441 4.2537C0.0796549 4.39549 0 4.58779 0 4.78831C0 4.98882 0.0796549 5.18113 0.221441 5.32291C0.363228 5.4647 0.555532 5.54435 0.756048 5.54435H4.03226V8.82056Z" fill="white"/>
            </svg>
ADD IMAGE
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>
          <button
            onClick={handlePrev}
            disabled={isPrevDisabled}
            className="bg-[linear-gradient(139.14deg,#303439_12.4%,#161718_94.96%)] shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101213] text-zinc-300 rounded-full p-0.5 sm:p-1.5 transition-colors hover:bg-black hover:text-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeftIcon />
          </button>
          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            className="bg-[linear-gradient(139.14deg,#303439_12.4%,#161718_94.96%)] shadow-[-5px_-3px_30px_-10px_#96BEE7,4px_5px_30px_5px_#101213] text-zinc-300 rounded-full p-0.5 sm:p-1.5 transition-colors hover:bg-black hover:text-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronRightIcon />
          </button>

        </div>
      </div>

<div className="mt-6 relative"> 
  <div className="overflow-hidden relative"> 
    <div
      className="flex transition-transform duration-300 ease-in-out px-3 py-3"  
      style={{ transform: `translateX(-${currentIndex * (100 / imagesPerPage)}%)` }}
    >
      {renderGallery()}
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default GalleryWidget;