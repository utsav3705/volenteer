export interface EventDto {
  eventID: number;
  eventName: string;
  description: string;
  date: string;
  location: string;
}

export interface CreateEventDto {
  eventName: string;
  description: string;
  date: string;
  location: string;
}
