import { CarView } from "./components/CarView";
import { ConsultationForm } from "./components/ConsultationForm";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div className="w-full bg-[#0a0a0a]">
      {/* Sticky Car View */}
      <div className="h-screen w-full sticky top-0 z-0 overflow-hidden">
        <CarView />
      </div>
      
      {/* Scrollable Form Section */}
      <div className="relative z-10 bg-[#0a0a0a] shadow-[0_-50px_100px_rgba(0,0,0,0.9)]">
        <ConsultationForm />
      </div>
      
      <Toaster position="bottom-right" expand={false} richColors />
    </div>
  );
}
