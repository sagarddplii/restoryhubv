import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Search, Shield, Calendar, Smartphone, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface WarrantyResult {
  model: string;
  purchaseDate: string;
  warrantyMonths: number;
  expiryDate: string;
  status: "Under Warranty" | "Expired";
}

const WarrantyCheck = () => {
  const [imei, setImei] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WarrantyResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Get API URL from environment or use localhost for development
  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imei.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/check-warranty`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imei: imei.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to check warranty');
      }
    } catch (err) {
      setError('Network error. Please check if the server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-lg border-b border-green-500/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="text-white hover:text-green-400 hover:bg-green-400/10"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
              <div className="text-2xl font-bold">
                <span className="text-green-400">Re</span>
                <span className="text-white">Story</span>
              </div>
            </div>
            <div className="text-white/60 text-sm">
              Warranty Check System
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-green-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Check Your <span className="text-green-400">Warranty</span>
            </h1>
            <p className="text-white/70 text-lg">
              Enter your device's IMEI number to check warranty status and coverage details
            </p>
          </div>

          {/* Form */}
          <Card className="bg-black/30 backdrop-blur-sm border-green-500/20 mb-8">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Search className="w-5 h-5 text-green-400" />
                <span>Enter IMEI Number</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    placeholder="Enter IMEI (e.g., 123456789012345)"
                    value={imei}
                    onChange={(e) => setImei(e.target.value)}
                    className="bg-black/50 border-green-500/30 text-white placeholder:text-white/50 focus:border-green-400 focus:ring-green-400/20"
                    disabled={isLoading}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={!imei.trim() || isLoading}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Check Warranty
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <Alert className="bg-red-500/10 border-red-500/30 text-red-400 mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Result */}
          {result && (
            <Card className="bg-black/30 backdrop-blur-sm border-green-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-2">
                  {result.status === "Under Warranty" ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <Clock className="w-5 h-5 text-orange-400" />
                  )}
                  <span>Warranty Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Status Badge */}
                <div className="flex justify-center">
                  <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    result.status === "Under Warranty"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                  }`}>
                    {result.status}
                  </div>
                </div>

                {/* Device Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-black/20 rounded-lg p-4 border border-green-500/10">
                    <div className="flex items-center space-x-2 mb-2">
                      <Smartphone className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Model</span>
                    </div>
                    <p className="text-white font-semibold">{result.model}</p>
                  </div>

                  <div className="bg-black/20 rounded-lg p-4 border border-green-500/10">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Warranty Period</span>
                    </div>
                    <p className="text-white font-semibold">{result.warrantyMonths} months</p>
                  </div>

                  <div className="bg-black/20 rounded-lg p-4 border border-green-500/10">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Purchase Date</span>
                    </div>
                    <p className="text-white font-semibold">{formatDate(result.purchaseDate)}</p>
                  </div>

                  <div className="bg-black/20 rounded-lg p-4 border border-green-500/10">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-green-400" />
                      <span className="text-white/70 text-sm">Expiry Date</span>
                    </div>
                    <p className="text-white font-semibold">{formatDate(result.expiryDate)}</p>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="bg-green-500/5 rounded-lg p-4 border border-green-500/20">
                  <p className="text-white/80 text-sm text-center">
                    {result.status === "Under Warranty"
                      ? "Your device is covered under ReStory warranty. Contact us for any support needs."
                      : "Your warranty has expired. Contact us for repair services and extended warranty options."
                    }
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Help Section */}
          <Card className="bg-black/20 backdrop-blur-sm border-green-500/10 mt-8">
            <CardHeader>
              <CardTitle className="text-white text-lg">Need Help Finding Your IMEI?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-white/70 text-sm">
                <div className="flex items-start space-x-2">
                  <Smartphone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong>iPhone/iPad:</strong> Settings → General → About → IMEI</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Smartphone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong>Mac:</strong> Apple Menu → About This Mac → System Report → Hardware</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Smartphone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span><strong>Physical Device:</strong> Check the back or SIM tray</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WarrantyCheck;
