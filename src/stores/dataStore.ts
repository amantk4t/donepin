import { defineStore } from "pinia";
import { getMeFn, getUsers } from "@/api/authApi";
import type { Roles, Team, Group, Member, IUser } from "@/api/types";
import {
  getTeams,
  getRoles,
  getGroups,
  getMembers,
  getMemberById,
} from "@/api/teamApi";

export const useDataStore = defineStore({
  id: "dataStore",
  state: () => ({
    user: {} as IUser,
    users: [] as any,
    groups: [] as Group[],
    roles: [] as Roles[],
    team: {} as Team,
    members: [] as Member[],
    teamId: "" as string,
    adminEmail: "" as string,
  }),
  actions: {
    setAdminEmail(email: string) {
      this.adminEmail = email;
      console.log("admin email ", this.adminEmail);
    },
    getInitials(fullName: string) {
      const names = fullName.split(" ");
      let initials = names[0].substring(0, 1).toUpperCase();
      if (names.length > 1) {
        initials += names[1].substring(0, 1).toUpperCase();
      }
      return initials;
    },
    getInitial(first: string, last: string) {
      const initials =
        first?.substring(0, 1).toUpperCase() +
        last?.substring(0, 1).toUpperCase();
      return initials;
    },

    checkValidation(email: string, isTyping: boolean) {
      if (isTyping) {
        return;
      } else {
        this.users.find((user: any) => {
          if (user.email == email) {
            console.log(`email ${user.email} is registered`);
            return { found: "1", user: user };
          } else {
            console.log(`email ${user.email} is not registered`);
            return { found: "0", user: null };
          }
        });
      }
    },
    async checkFromLocalStorage() {
      const localStorageTeamId = localStorage.getItem("teamId");
      const localStorageUsers = localStorage.getItem("users");
      if (this.teamId === "" || this.users.length === 0) {
        if (localStorageTeamId && localStorageUsers) {
          this.teamId = localStorageTeamId;
          this.users = localStorageUsers;
        } else {
          await this.fetchTeam();
        }
      }
    },
    async fetchUser() {
      this.user = (await getMeFn()).data;
      return this.user;
    },
    async fetchAllUsers() {
      this.users = await getUsers();
      localStorage.setItem("users", this.users);
      return this.users;
    },
    async fetchUserById(userId: string) {
      this.checkFromLocalStorage();
      const users = await this.fetchAllUsers();
      const user = users.find((usr: IUser) => {
        if (usr.id === userId) {
          return usr;
        }
      });
      return user;
    },
    async fetchUserByEmail(email: string) {
      this.checkFromLocalStorage();
      const users = await this.fetchAllUsers();
      const user = users.find((usr: IUser) => {
        if (usr.email === email) {
          return usr;
        }
      });
      return user;
    },
    async fetchTeam() {
      const team = await getTeams(await this.fetchUser());
      localStorage.setItem("teamId", team.id);
    },
    async fetchGroups() {
      this.checkFromLocalStorage();
      const groups = await getGroups(this.teamId);
      return groups.data;
    },
    async fetchRoles() {
      this.checkFromLocalStorage();
      const roles = await getRoles(this.teamId);
      return roles;
    },
    async fetchMembers() {
      this.checkFromLocalStorage();
      const members = await getMembers(this.teamId);
      return members;
    },
    async fetchMembersById(teamId: string) {
      const members = await getMemberById(teamId, this.user.id);
      return members;
    },
  },
});
