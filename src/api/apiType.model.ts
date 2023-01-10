export interface createTeam {
  memberEmail: string;
  memberJobRole: string;
  workingTime?: string;
  teamMemberStatus?: string | any;
  hoursPerWeek?: number;
  yearlyVacation?: number;
  vacationResetMonth?: string;
  workingDays?: number;
  addMemberAttendance?: boolean;
}

export interface createGroup {
  groupName: any;
}

export interface modalDelete {
  status: boolean;
  fromComponent: string;
}

// export { createTeam, createGroup, modalDelete };
