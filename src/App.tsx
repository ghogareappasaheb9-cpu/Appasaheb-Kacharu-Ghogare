import React, { useState, useMemo } from 'react';
import { Search, Plus, UserPlus, Users, MapPin, Phone, Briefcase, Info, Camera } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { VillageProfile, ProfileFormData } from './types';

export default function App() {
  const [profiles, setProfiles] = useState<VillageProfile[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      village: 'Wadgaon',
      taluka: 'Haveli',
      district: 'Pune',
      mobileNumber: '9876543210',
      occupation: 'Agriculture',
      otherInfo: 'Progressive farmer with expertise in organic farming.',
      photoUrl: 'https://picsum.photos/seed/rajesh/200',
      createdAt: Date.now() - 86400000,
    },
    {
      id: '2',
      name: 'Sunita Patil',
      village: 'Khed',
      taluka: 'Khed',
      district: 'Pune',
      mobileNumber: '9988776655',
      occupation: 'Education',
      otherInfo: 'Primary school teacher and community leader.',
      photoUrl: 'https://picsum.photos/seed/sunita/200',
      createdAt: Date.now() - 172800000,
    }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('directory');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [formData, setFormData] = useState<ProfileFormData>({
    name: '',
    village: '',
    photoUrl: '',
    taluka: '',
    district: '',
    mobileNumber: '',
    occupation: '',
    otherInfo: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfile: VillageProfile = {
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
    };
    setProfiles(prev => [newProfile, ...prev]);
    setFormData({
      name: '',
      village: '',
      photoUrl: '',
      taluka: '',
      district: '',
      mobileNumber: '',
      occupation: '',
      otherInfo: '',
    });
    setIsFormOpen(false);
    setActiveTab('directory');
    toast.success('Profile added successfully!');
  };

  const filteredProfiles = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return profiles.filter(profile => 
      profile.name.toLowerCase().includes(query) ||
      profile.village.toLowerCase().includes(query) ||
      profile.taluka.toLowerCase().includes(query) ||
      profile.district.toLowerCase().includes(query)
    );
  }, [profiles, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 py-4 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Users className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Village Connect</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Digital Directory</p>
            </div>
          </div>

          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              placeholder="Search by name, village, taluka..."
              className="pl-10 bg-slate-100 border-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
                <Plus className="w-4 h-4" />
                Add Profile
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">New Entry</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Enter name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobileNumber">Mobile Number</Label>
                    <Input id="mobileNumber" name="mobileNumber" value={formData.mobileNumber} onChange={handleInputChange} required placeholder="10-digit number" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="village">Village</Label>
                    <Input id="village" name="village" value={formData.village} onChange={handleInputChange} required placeholder="Village name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taluka">Taluka</Label>
                    <Input id="taluka" name="taluka" value={formData.taluka} onChange={handleInputChange} required placeholder="Taluka" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="district">District</Label>
                    <Input id="district" name="district" value={formData.district} onChange={handleInputChange} required placeholder="District" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="occupation">Occupation</Label>
                    <Input id="occupation" name="occupation" value={formData.occupation} onChange={handleInputChange} required placeholder="e.g. Farmer, Teacher" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photoUrl">Photo URL (Optional)</Label>
                  <div className="flex gap-2">
                    <Input id="photoUrl" name="photoUrl" value={formData.photoUrl} onChange={handleInputChange} placeholder="https://..." />
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="icon" 
                      className="shrink-0"
                      onClick={() => {
                        const randomId = Math.floor(Math.random() * 1000);
                        setFormData(prev => ({ ...prev, photoUrl: `https://picsum.photos/seed/${randomId}/200` }));
                      }}
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="otherInfo">Other Information</Label>
                  <Textarea id="otherInfo" name="otherInfo" value={formData.otherInfo} onChange={handleInputChange} placeholder="Any additional details..." className="min-h-[100px]" />
                </div>

                <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-semibold mt-4">
                  Save Information
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="bg-slate-200/50 p-1">
              <TabsTrigger value="directory" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Directory
              </TabsTrigger>
              <TabsTrigger value="stats" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                Statistics
              </TabsTrigger>
            </TabsList>
            <p className="text-sm text-slate-500">
              Showing {filteredProfiles.length} profiles
            </p>
          </div>

          <TabsContent value="directory" className="mt-0">
            {filteredProfiles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredProfiles.map((profile) => (
                    <motion.div
                      key={profile.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card className="overflow-hidden border-slate-200 hover:shadow-md transition-shadow group">
                        <div className="h-2 bg-indigo-600" />
                        <CardHeader className="pb-2">
                          <div className="flex items-start gap-4">
                            <Avatar className="w-16 h-16 border-2 border-slate-100">
                              <AvatarImage src={profile.photoUrl} alt={profile.name} />
                              <AvatarFallback className="bg-indigo-50 text-indigo-600 font-bold text-xl">
                                {profile.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <CardTitle className="text-lg font-bold truncate group-hover:text-indigo-600 transition-colors">
                                {profile.name}
                              </CardTitle>
                              <CardDescription className="flex items-center gap-1 text-slate-500">
                                <MapPin className="w-3 h-3" />
                                {profile.village}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-2">
                          <div className="grid grid-cols-2 gap-y-3 text-sm">
                            <div className="space-y-1">
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Taluka</p>
                              <p className="font-medium">{profile.taluka}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">District</p>
                              <p className="font-medium">{profile.district}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Mobile</p>
                              <div className="flex items-center gap-1 text-indigo-600 font-semibold">
                                <Phone className="w-3 h-3" />
                                {profile.mobileNumber}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Occupation</p>
                              <div className="flex items-center gap-1">
                                <Briefcase className="w-3 h-3 text-slate-400" />
                                {profile.occupation}
                              </div>
                            </div>
                          </div>
                          
                          {profile.otherInfo && (
                            <div className="pt-2 border-t border-slate-100">
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">About</p>
                              <p className="text-xs text-slate-600 line-clamp-2 italic">
                                "{profile.otherInfo}"
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
                <div className="bg-slate-100 p-4 rounded-full mb-4">
                  <UserPlus className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">No profiles found</h3>
                <p className="text-slate-500 max-w-xs mx-auto mt-1">
                  {searchQuery ? `No results for "${searchQuery}". Try a different search term.` : 'Start by adding your first village profile to the directory.'}
                </p>
                {!searchQuery && (
                  <Button variant="outline" className="mt-6" onClick={() => setIsFormOpen(true)}>
                    Add First Profile
                  </Button>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="stats">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total Profiles</CardDescription>
                  <CardTitle className="text-4xl font-bold text-indigo-600">{profiles.length}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Villages Covered</CardDescription>
                  <CardTitle className="text-4xl font-bold text-emerald-600">
                    {new Set(profiles.map(p => p.village)).size}
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Districts</CardDescription>
                  <CardTitle className="text-4xl font-bold text-amber-600">
                    {new Set(profiles.map(p => p.district)).size}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Toaster position="bottom-right" />
    </div>
  );
}
