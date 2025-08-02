import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Clock, DollarSign, Briefcase, Building } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [jobType, setJobType] = useState("all");
  const [location, setLocation] = useState("all");

  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$120,000 - $150,000",
      posted: "2 days ago",
      description: "We're looking for a senior software engineer to join our growing team...",
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      remote: true
    },
    {
      id: 2,
      title: "Marketing Manager",
      company: "Growth Solutions",
      location: "New York, NY",
      type: "Full-time",
      salary: "$80,000 - $100,000",
      posted: "1 week ago",
      description: "Lead our marketing efforts and drive customer acquisition...",
      skills: ["Digital Marketing", "SEO", "Analytics", "Content Strategy"],
      remote: false
    },
    {
      id: 3,
      title: "UX Designer",
      company: "Design Studio",
      location: "Remote",
      type: "Contract",
      salary: "$60 - $80/hour",
      posted: "3 days ago",
      description: "Create beautiful and intuitive user experiences for our clients...",
      skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      remote: true
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "Analytics Pro",
      location: "Chicago, IL",
      type: "Part-time",
      salary: "$50,000 - $65,000",
      posted: "5 days ago",
      description: "Analyze data to provide insights and drive business decisions...",
      skills: ["Python", "SQL", "Tableau", "Statistics"],
      remote: false
    },
    {
      id: 5,
      title: "Customer Success Manager",
      company: "SaaS Startup",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$70,000 - $90,000",
      posted: "1 day ago",
      description: "Help our customers achieve success with our platform...",
      skills: ["Customer Relations", "SaaS", "Project Management", "Communication"],
      remote: true
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = jobType === "all" || job.type.toLowerCase().includes(jobType.toLowerCase());
    const matchesLocation = location === "all" || 
                           job.location.toLowerCase().includes(location.toLowerCase()) ||
                           (location === "remote" && job.remote);
    return matchesSearch && matchesType && matchesLocation;
  });

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Job Board</h1>
          <p className="text-muted-foreground text-lg">
            Find your next career opportunity or post a job opening
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, companies, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={jobType} onValueChange={setJobType}>
                <SelectTrigger>
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>

              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="san francisco">San Francisco</SelectItem>
                  <SelectItem value="new york">New York</SelectItem>
                  <SelectItem value="chicago">Chicago</SelectItem>
                  <SelectItem value="austin">Austin</SelectItem>
                </SelectContent>
              </Select>

              <Button>
                <Briefcase className="w-4 h-4 mr-2" />
                Post a Job
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Jobs List */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{job.title}</h3>
                      {job.remote && (
                        <Badge variant="secondary">Remote</Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center text-muted-foreground mb-2">
                      <Building className="w-4 h-4 mr-2" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {job.type}
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {job.salary}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-3 line-clamp-2">
                      {job.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {job.skills.map((skill, index) => (
                        <Badge key={index} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      Posted {job.posted}
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2 ml-6">
                    <Button>Apply Now</Button>
                    <Button variant="outline">Save Job</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No jobs found matching your criteria.</p>
            <Button className="mt-4">Post the First Job</Button>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Jobs;

