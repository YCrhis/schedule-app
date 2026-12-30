
export type ScheduleStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type MySchedule = {
  _id: string;
  title: string;
  description?: string;
  startAt: string;
  endAt: string;
  status: ScheduleStatus;
  service?: Record<string,string>;
  location?: string;
};

export type OtherSchedule = {
  _id: string;
  startAt: string;
  endAt: string;
  title: string;
  service: string;
  status: ScheduleStatus;
};

export type Schedule = MySchedule | OtherSchedule;

export type ScheduleFilter =
  | "all"
  | "mine"
  | "availability";

export interface ScheduleForm {
  title: string;
  description: string;
  startAt: string;
  endAt: string;
  status: ScheduleStatus;
  service: string;
  location: string;
  userId:string;
  clientName: string;
  accessPassword?: string;
}
