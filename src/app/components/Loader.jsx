// export default function Loader() {
//   return (
//     <div className="fixed inset-0 bg-[#0D0F14] flex items-center justify-center z-[9999]">
//       <div className="relative w-48 h-[2px] bg-gray-800 overflow-hidden">
//         <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-600 to-orange-400 animate-loaderLine"></div>
//       </div>
//     </div>
//   );
// }

import Image from "next/image";
import {  whitelogo } from "../../../public/Image";



export default function Loader({ onFinish }) {
  return (
    <div
      className="fixed inset-0 bg-[#0D0F14] flex items-center justify-center z-[9999] animate-fadeOut delay-[2000ms]"
      onAnimationEnd={onFinish}
    >
        <div className="flex flex-col items-center space-y-4">
            <Image
                src={whitelogo}
                alt="Logo"
                width={130}
                height={100}
                className="h-30 "
            />
      <div className="relative w-48 h-[1px] bg-gray-700 overflow-hidden rounded">
        <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-500 to-orange-400 animate-loaderLine" />
      </div>
    </div>
    </div>
  );
}
