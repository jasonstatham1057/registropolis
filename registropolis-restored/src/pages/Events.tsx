import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Calendar, MapPin, Clock, Users, Heart, Plus, Ticket } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const Events = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");

  const events = [
    {
      id: 1,
      title: "Tech Conference 2024",
      description: "Join industry leaders for the biggest tech conference of the year...",
      date: "2024-01-15",
      time: "9:00 AM - 6:00 PM",
      location: "Convention Center, San Francisco",
      category: "Technology",
      price: "$299",
      attendees: 1250,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
      organizer: "TechEvents Inc.",
      featured: true
    },
    {
      id: 2,
      title: "Local Food Festival",
      description: "Taste the best local cuisine from over 50 vendors...",
      date: "2024-01-20",
      time: "11:00 AM - 8:00 PM",
      location: "Central Park, New York",
      category: "Food & Drink",
      price: "Free",
      attendees: 3500,
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
      organizer: "City Events"
    },
    {
      id: 3,
      title: "Jazz Night at Blue Note",
      description: "An intimate evening with renowned jazz musicians...",
      date: "2024-01-18",
      time: "8:00 PM - 11:00 PM",
      location: "Blue Note Jazz Club, Chicago",
      category: "Music",
      price: "$45",
      attendees: 120,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      organizer: "Blue Note Venues"
    },
    {
      id: 4,
      title: "Startup Pitch Competition",
      description: "Watch innovative startups pitch their ideas to investors...",
      date: "2024-01-22",
      time: "2:00 PM - 6:00 PM",
      location: "Innovation Hub, Austin",
      category: "Business",
      price: "$25",
      attendees: 200,
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop",
      organizer: "Startup Austin"
    },
    {
      id: 5,
      title: "Art Gallery Opening",
      description: "Discover contemporary art from emerging local artists...",
      date: "2024-01-25",
      time: "6:00 PM - 9:00 PM",
      location: "Modern Art Gallery, Los Angeles",
      category: "Arts & Culture",
      price: "Free",
      attendees: 150,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      organizer: "LA Art Collective"
    },
    {
      id: 6,
      title: "Marathon Training Workshop",
      description: "Learn from professional coaches and prepare for your next race...",
      date: "2024-01-28",
      time: "7:00 AM - 10:00 AM",
      location: "City Sports Complex, Denver",
      category: "Sports & Fitness",
      price: "$35",
      attendees: 85,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      organizer: "Denver Running Club"
    }
  ];

  const categories = ["all", "Technology", "Food & Drink", "Music", "Business", "Arts & Culture", "Sports & Fitness"];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "all" || event.category === category;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Events</h1>
          <p className="text-muted-foreground text-lg">
            Discover and create events happening in your community
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="tomorrow">Tomorrow</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>

              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Featured Event */}
        {filteredEvents.some(event => event.featured) && (
          <Card className="mb-8 border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
            <CardContent className="p-6">
              <Badge className="mb-4">Featured Event</Badge>
              {filteredEvents.filter(event => event.featured).map((event) => (
                <div key={event.id} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
                    <p className="text-muted-foreground mb-4">{event.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        {formatDate(event.date)} • {event.time}
                      </div>
                      <div className="flex items-center text-sm">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm">
                        <Users className="w-4 h-4 mr-2" />
                        {event.attendees} attending
                      </div>
                      <div className="flex items-center text-sm font-semibold">
                        <Ticket className="w-4 h-4 mr-2" />
                        {event.price}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button>Get Tickets</Button>
                      <Button variant="outline">
                        <Heart className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.filter(event => !event.featured).map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                >
                  <Heart className="w-4 h-4" />
                </Button>
                <Badge className="absolute top-2 left-2" variant="secondary">
                  {event.category}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2">{event.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {event.description}
                  </p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                    {event.location}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                      {event.attendees} attending
                    </div>
                    <span className="font-semibold text-primary">{event.price}</span>
                  </div>
                </div>
                
                <div className="text-xs text-muted-foreground mb-4">
                  Organized by {event.organizer}
                </div>
                
                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    <Ticket className="w-4 h-4 mr-2" />
                    Get Tickets
                  </Button>
                  <Button variant="outline" size="sm">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No events found matching your criteria.</p>
            <Button className="mt-4">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Event
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Events;

