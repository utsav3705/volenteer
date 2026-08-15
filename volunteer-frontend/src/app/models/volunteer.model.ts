export interface VolunteerDto {
  volunteerID: number;
  name: string;
  email: string;
  phone: string;
  skills: string;
  userID?: number;
}

export interface CreateVolunteerDto {
  name: string;
  email: string;
  phone: string;
  skills: string;
}
