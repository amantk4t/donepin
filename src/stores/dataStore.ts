import { defineStore } from 'pinia';
import { getMeFn } from "@/api/authApi";
import type {Roles, Team, Group, Member, IUser} from '@/api/types';
import { getTeams, getRoles, getGroups, getMembers, getMemberById } from "@/api/teamApi";

export const useDataStore = defineStore({
    id: 'dataStore',
    state: () => ({
        user: {} as IUser,
        groups: [] as Group[],
        roles: [] as Roles[],
        team: {} as Team,
        members: [] as Member[],
        teamId: "" as string,
    }),
    actions: {
        async checkFromLocalStorage() {
            const localStorageTeamId = localStorage.getItem("teamId");
            if(this.teamId === "") {
                if(localStorageTeamId) {
                    this.teamId = localStorageTeamId;
                }
                else {
                    await this.fetchTeam();
                }
            }
        },
        async fetchUser() {
            this.user = (await getMeFn()).data;
            return this.user;
        },
        async fetchUserById(userId: string) {
            // const user = (await getMeFn()).data;
            // return user;
        },
        async fetchTeam() {
            const team = await getTeams(await this.fetchUser());
            localStorage.setItem("teamId", team.id);
        },
        async fetchGroups() {
            this.checkFromLocalStorage()
            const groups = await getGroups(this.teamId);
            return groups.data;
        },
        async fetchRoles() {
            this.checkFromLocalStorage()
            const roles = await getRoles(this.teamId);
            return roles;
        },
        async fetchMembers() {
            this.checkFromLocalStorage()
            const members = await getMembers(this.teamId);
            return members;
        },
        async fetchMembersById(teamId: string) {
            const members = await getMemberById(teamId, this.user.id);
            return members;
        },
    }
});

 
