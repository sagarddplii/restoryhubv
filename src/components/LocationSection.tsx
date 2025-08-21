import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Mail, Navigation, Map } from "lucide-react";
import { useState } from "react";

const LocationSection = () => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const storeLocation = {
    lat: 15.8497, // Belagavi coordinates
    lng: 74.4977,
    address: "Plot No # 5730, Congress Rd, Beside Hotel Masterchef, Ashraywadi, Maratha Colony, Tilakwadi, Belagavi, Karnataka 590006"
  };

  const handlePreviewLocation = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=Restory+Gadgets`;
    window.open(mapsUrl, '_blank');
  };

  const handleGetDirections = () => {
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(storeLocation.address)}`;
    window.open(directionsUrl, '_blank');
  };

  const handleContactUs = () => {
    const email = 'info@restory.com';
    const subject = 'Inquiry about ReStory Products';
    const body = 'Hello, I would like to know more about your pre-owned Apple products.';
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);
  };

  const handleGetCurrentLocation = () => {
    setIsGettingLocation(true);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          setIsGettingLocation(false);
          
          // Open Google Maps with user's location and directions to store
          const directionsUrl = `https://www.google.com/maps/dir/${latitude},${longitude}/${encodeURIComponent(storeLocation.address)}`;
          window.open(directionsUrl, '_blank');
        },
        (error) => {
          console.error('Error getting location:', error);
          setIsGettingLocation(false);
          alert('Unable to get your location. Please try again or use the "Get Directions" button.');
        }
      );
    } else {
      setIsGettingLocation(false);
      alert('Geolocation is not supported by this browser.');
    }
  };

  return (
    <section id="location" className="py-20 bg-gradient-to-b from-restory-tech to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Visit Our <span className="text-restory-green">Store</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience our premium Apple products in person. Our showroom will be opening soon 
            in the heart of the city, designed for the ultimate tech experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Store Information */}
          <div className="space-y-8">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-foreground">
                  <MapPin className="w-6 h-6 text-restory-green" />
                  <span>Store Location</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">ReStory Apple Store</h3>
                  <p className="text-muted-foreground">
                    Plot No # 5730, Congress Rd<br />
                    Beside Hotel Masterchef, Ashraywadi<br />
                    Maratha Colony, Tilakwadi, Belagavi<br />
                    Karnataka 590006
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-restory-green mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-foreground">Opening Hours</h4>
                      <p className="text-sm text-muted-foreground">
                        Mon - Sat: 10 AM - 8 PM<br />
                        Sunday: 12 PM - 6 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-restory-green mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-foreground">Contact</h4>
                      <p className="text-sm text-muted-foreground">
                        +91 98445 51616<br />
                        info@restory.com
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    className="bg-restory-green hover:bg-restory-green-dark text-primary-foreground"
                    onClick={handleGetDirections}
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground"
                    onClick={handleContactUs}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Contact Us
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Store Features */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="text-foreground">What to Expect</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Hands-on Product Testing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Expert Technical Support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Warranty Services</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Trade-in Programs</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Personalized Consultation</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-restory-green rounded-full"></div>
                      <span className="text-sm text-muted-foreground">Same-day Pickup</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map Placeholder */}
          <div className="lg:sticky lg:top-24">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-restory-green/10 to-restory-green/5 flex items-center justify-center relative">
                <div className="text-center space-y-4">
                  <MapPin className="w-16 h-16 text-restory-green mx-auto" />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground max-w-xs">
                      Preview our location and get directions to our store
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      variant="outline" 
                      className="border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground"
                      onClick={handlePreviewLocation}
                    >
                      <Map className="w-4 h-4 mr-2" />
                      Preview Location
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-restory-green text-restory-green hover:bg-restory-green hover:text-primary-foreground"
                      onClick={handleGetCurrentLocation}
                      disabled={isGettingLocation}
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      {isGettingLocation ? "Detecting..." : "Get Detection"}
                    </Button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 left-4 w-3 h-3 bg-restory-green/20 rounded-full animate-pulse"></div>
                <div className="absolute top-8 right-6 w-2 h-2 bg-restory-green/30 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>
                <div className="absolute bottom-6 left-8 w-4 h-4 bg-restory-green/15 rounded-full animate-pulse" style={{ animationDelay: "2s" }}></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-restory-green/25 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }}></div>
              </div>
            </Card>

            {/* Notification Card */}
            <Card className="mt-6 bg-restory-green/5 border-restory-green/20">
              <CardContent className="p-6 text-center">
                <h4 className="font-semibold text-foreground mb-2">Get Notified</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Be the first to know when our store opens and receive exclusive launch offers
                </p>
                <Button className="w-full bg-restory-green hover:bg-restory-green-dark text-primary-foreground">
                  Join Our Newsletter
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;