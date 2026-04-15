export interface VillageProfile {
  id: string;
  name: string;
  village: string;
  photoUrl?: string;
  taluka: string;
  district: string;
  mobileNumber: string;
  occupation: string;
  otherInfo?: string;
  createdAt: number;
}

export type ProfileFormData = Omit<VillageProfile, 'id' | 'createdAt'>;
