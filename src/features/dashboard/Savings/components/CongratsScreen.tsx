// "use client";

// import React from "react";
// import { CheckCircle } from "lucide-react";
// import Button from "@/components/ui/Button";
// import { CONGRATS } from "@/config";
// import { closeModal } from "@/signals";

// interface CongratsScreenProps {
//   icon?: React.ReactNode;
// }

// const CongratsScreen: React.FC<CongratsScreenProps> = ({ icon }) => (
//   <div className="flex flex-col items-center text-center py-8 gap-5">
//     <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center">
//       {icon ?? (
//         <CheckCircle
//           size={44}
//           className="text-[#F5B800]"
//           aria-hidden="true"
//           strokeWidth={1.5}
//         />
//       )}
//     </div>

//     <div className="space-y-1">
//       <h3 className="text-xl font-bold text-gray-900">{CONGRATS.title}</h3>
//       <p className="text-sm font-medium text-gray-600">{CONGRATS.subtitle}</p>
//       <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
//         {CONGRATS.body}
//       </p>
//     </div>

//     <Button onClick={closeModal} className="w-full mt-2" size="lg">
//       {CONGRATS.cta}
//     </Button>
//   </div>
// );

// export default CongratsScreen;
