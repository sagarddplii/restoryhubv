import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WarrantyCheck = () => {
  const navigate = useNavigate();

  return (
    <Button 
      className="bg-restory-green hover:bg-restory-green-dark text-primary-foreground pulse-glow"
      size="lg"
      onClick={() => navigate('/warranty-check')}
    >
      <Shield className="w-5 h-5 mr-2" />
      Check Warranty
    </Button>
  );
};

export default WarrantyCheck;