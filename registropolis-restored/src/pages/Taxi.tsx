import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Clock, Car, Star, Navigation, Phone } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const Taxi = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [rideType, setRideType] = useState("standard");
  const [scheduledTime, setScheduledTime] = useState("");

  const rideOptions = [
    {
      id: "economy",
      name: "Economy",
      description: "Affordable rides",
      price: "$12-15",
      eta: "3-5 min",
      icon: "🚗"
    },
    {
      id: "standard",
      name: "Standard",
      description: "Comfortable rides",
      price: "$18-22",
      eta: "2-4 min",
      icon: "🚙"
    },
    {
      id: "premium",
      name: "Premium",
      description: "Luxury vehicles",
      price: "$25-30",
      eta: "5-8 min",
      icon: "🚘"
    },
    {
      id: "xl",
      name: "XL",
      description: "Extra space for groups",
      price: "$22-28",
      eta: "4-7 min",
      icon: "🚐"
    }
  ];

  const recentRides = [
    {
      id: 1,
      from: "Downtown Office",
      to: "Airport Terminal 1",
      date: "Today, 2:30 PM",
      driver: "Mike Johnson",
      rating: 4.9,
      fare: "$45.50",
      status: "completed"
    },
    {
      id: 2,
      from: "Home",
      to: "Shopping Mall",
      date: "Yesterday, 6:15 PM",
      driver: "Sarah Chen",
      rating: 5.0,
      fare: "$18.75",
      status: "completed"
    },
    {
      id: 3,
      from: "Restaurant",
      to: "Home",
      date: "Dec 25, 9:45 PM",
      driver: "David Wilson",
      rating: 4.8,
      fare: "$22.30",
      status: "completed"
    }
  ];

  const nearbyDrivers = [
    { id: 1, name: "Alex Rodriguez", rating: 4.9, eta: "2 min", distance: "0.3 mi" },
    { id: 2, name: "Emma Thompson", rating: 4.8, eta: "4 min", distance: "0.7 mi" },
    { id: 3, name: "John Smith", rating: 5.0, eta: "3 min", distance: "0.5 mi" }
  ];

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Taxi Services</h1>
          <p className="text-muted-foreground text-lg">
            Book reliable rides and get around your city with ease
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Book a Ride</CardTitle>
                <CardDescription>Enter your pickup and destination</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-green-500" />
                  <Input
                    placeholder="Pickup location"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-red-500" />
                  <Input
                    placeholder="Where to?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select value={rideType} onValueChange={setRideType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Ride Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {rideOptions.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          {option.icon} {option.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <div className="relative">
                    <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="datetime-local"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="pl-10"
                      placeholder="Schedule for later (optional)"
                    />
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  <Navigation className="w-4 h-4 mr-2" />
                  Find Rides
                </Button>
              </CardContent>
            </Card>

            {/* Ride Options */}
            {pickup && destination && (
              <Card>
                <CardHeader>
                  <CardTitle>Available Rides</CardTitle>
                  <CardDescription>Choose your preferred ride option</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {rideOptions.map((option) => (
                      <div
                        key={option.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          rideType === option.id ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                        }`}
                        onClick={() => setRideType(option.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{option.icon}</span>
                            <div>
                              <h4 className="font-semibold">{option.name}</h4>
                              <p className="text-sm text-muted-foreground">{option.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{option.price}</p>
                            <p className="text-sm text-muted-foreground">{option.eta}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button className="w-full mt-4" size="lg">
                    <Car className="w-4 h-4 mr-2" />
                    Book {rideOptions.find(r => r.id === rideType)?.name} Ride
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Nearby Drivers */}
            <Card>
              <CardHeader>
                <CardTitle>Nearby Drivers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {nearbyDrivers.map((driver) => (
                    <div key={driver.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Car className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-medium">{driver.name}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{driver.rating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-medium">{driver.eta}</p>
                        <p className="text-muted-foreground">{driver.distance}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Rides */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Rides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentRides.map((ride) => (
                    <div key={ride.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{ride.from}</p>
                          <p className="text-sm text-muted-foreground">to {ride.to}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {ride.status}
                        </Badge>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <div>
                          <p className="text-muted-foreground">{ride.date}</p>
                          <div className="flex items-center gap-1">
                            <span>{ride.driver}</span>
                            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            <span>{ride.rating}</span>
                          </div>
                        </div>
                        <p className="font-semibold">{ride.fare}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" className="w-full mt-4">
                  View All Rides
                </Button>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Emergency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Need immediate assistance? Contact our 24/7 support.
                </p>
                <Button variant="destructive" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Emergency Call
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Taxi;

