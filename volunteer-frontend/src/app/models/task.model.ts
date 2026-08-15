export interface TaskDto {
  taskID: number;
  eventID: number;
  eventName: string;
  volunteerID: number;
  volunteerName: string;
  taskName: string;
  description: string;
  status: string;
}

export interface CreateTaskDto {
  eventID: number;
  volunteerID: number;
  taskName: string;
  description: string;
}

export interface UpdateTaskStatusDto {
  status: string;
}
