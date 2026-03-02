// "use client";

// import React from "react";
// import { useStore } from "@nanostores/react";
// import OnboardingModal from "@/components/ui/Modal";
// import Button from "@/components/ui/Button";
// import { $settings, updateSetting } from "@/signals";
// import { SETTINGS_META } from "@/config";
// import { cn } from "@/lib/utils";

// interface InviteSettingsModalProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const InviteSettingsModal: React.FC<InviteSettingsModalProps> = ({
//   isOpen,
//   onClose,
// }) => {
//   const settings = useStore($settings);

//   return (
//     <OnboardingModal
//       isOpen={isOpen}
//       onClose={onClose}
//       title={SETTINGS_META.title}
//       description={SETTINGS_META.description}
//       size="sm"
//     >
//       <div className="space-y-1">
//         {SETTINGS_META.options.map((opt) => {
//           const enabled = settings[opt.key] ?? opt.default;
//           return (
//             <div
//               key={opt.key}
//               className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
//             >
//               <div>
//                 <p className="text-sm font-semibold text-gray-800">{opt.label}</p>
//                 <p className="text-xs text-gray-400 mt-0.5">{opt.description}</p>
//               </div>
//               {/* Toggle */}
//               <button
//                 role="switch"
//                 aria-checked={enabled}
//                 aria-label={`Toggle ${opt.label}`}
//                 onClick={() => updateSetting(opt.key, !enabled)}
//                 className={cn(
//                   "relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ml-4",
//                   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B800] focus-visible:ring-offset-2",
//                   enabled ? "bg-[#F5B800]" : "bg-gray-200"
//                 )}
//               >
//                 <span
//                   className={cn(
//                     "absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200",
//                     enabled ? "translate-x-6" : "translate-x-1"
//                   )}
//                 />
//               </button>
//             </div>
//           );
//         })}
//       </div>

//       <Button onClick={onClose} className="w-full mt-5" size="md">
//         Save Settings
//       </Button>
//     </OnboardingModal>
//   );
// };

// export default InviteSettingsModal;
