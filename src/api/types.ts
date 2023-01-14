import { string } from "zod";

export interface IUser {
  id: string; 
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  image: string;
  role: string;
  status: string;
  isDeleted: boolean;
  isEmailVerified: boolean;
  emailVerificationToken: number;
  emailVerificationTokenTime: Date;
  resetPasswordToken: number;
  resetPasswordTokenTime: Date;
  workspaces: string;
  ipAddress: string;
  lastLogin: Date;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}

export interface GenericResponse {
  Status_code: string;
  message: string;
  error: any
}

export interface ILoginInput {
  email: string;
  password: string;
}

export interface ILoginResponse {
  Status_code: string;
  data: {
    token: string;
    user: IUser | null;
    _doc: IUser | null;

  };
  error: any;
}

export interface ISignUpInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface IUserResponse {
  Status_code: string;
  data: IUser;
  error: string;
}

export interface IuserVerification {
  verificationToken: number;
  email: string;
}

export interface IRestVerification {
  resetPasswordToken: number;
  email: string;
}

export interface IRestPassword {
  resetPasswordToken: number;
  newPassword: string;
  confirmPassword: string;
}

export interface Team {
  _id: string
  workspaceId: string
  isDeleted: boolean
  createdAt: Date
  updatedAt: Date
  __v: number
  roles: []
  groups: []
  members: []
  id: string
}

export interface Roles {
  finance: {
    access: boolean
    manage: boolean
  }
  work: {
    access: boolean
    manage: boolean
  }
  attendance: {
    access: boolean
    manage: boolean
  }
  team: {
    access: boolean
    manage: boolean
  }
  _id: string
  teamId: string
  name: string
  isDeleted: boolean
  __v: number
  createdAt: Date
  updatedAt: Date
  id: string
}

export interface Member {
  id: number
  memberEmail: string
  memberId: ILoginInput
  adminId: ILoginInput
  memberJobRole: string
  teamMemberRole: string
  teamMemberStatus: string
  groupId: Group
  workingTime: string
  hoursPerWeek: number
  yearlyVacation: number
  isVacationReset: boolean
  vacationResetMonth: string
  isDeleted: boolean
  isMember: boolean
  teamVerificationToken: number
  teamVerificationTokenTime: Date
  createdAt: Date
  updatedAt: Date
}

export interface Group {
  _id: number
  name: string
  teamId: string
  isDeleted: boolean
  groupMemberId: []
  status: string
  __v: number
  createdAt: Date
  updatedAt: Date
  id: string
}
