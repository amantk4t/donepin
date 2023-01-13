import { defineStore } from 'pinia';
import { getMeFn } from "@/api/authApi";
import type {Roles, Team, Group, Member, IUser} from '@/api/types';
import { getTeams, getRoles, getGroups, getMembers } from "@/api/teamApi";

export const useDataStore = defineStore({
    id: 'dataStore',
    state: () => ({
        groups: [] as Group[],
        roles: [] as Roles[],
        teams: [] as Team[],
        members: [] as Member[],
        isGroupLoading: false,
        isRoleLoading: false,
        isTeamLoading: false,
        isMemberLoading: false,
        workspaceId: "63c131cc0ace121673ad7f84",
        teamId: "",
        user: {} as IUser
    }),
    actions: {
        // fetch data from api
        async fetchUser() {
            this.user = (await getMeFn()).data;
        },
        async fetchTeams() {
            this.isTeamLoading = true;
            return getTeams(this.workspaceId).then(({ data }) => {
                this.setTeams(data);
                this.isTeamLoading = false;
            });
        },
        async fetchGroups() {
            this.isGroupLoading = true;
            return getGroups(this.teamId).then(({ data }) => {
                this.setGroups(data);
                this.isGroupLoading = false;
            });
        },
        async fetchRoles() {
            this.isRoleLoading = true;
            return getRoles(this.teamId).then(({ data }) => {
                this.setRoles(data);
                this.isRoleLoading = false;
            });
        },
        async fetchMembers() {
            this.isMemberLoading = true;
            return getMembers(this.teamId).then(({ data }) => {
                this.setMembers(data);
                this.isMemberLoading = false;
            });
        },

        // set data
        setTeams(teams: Team[]) {
            this.teams = teams;
        },
        setGroups(groups: Group[]) {
            this.groups = groups;
        },
        setRoles(roles: Roles[]) {
            this.roles = roles;
        },
        setMembers(members: Member[]) {
            this.members = members;
        }
    }
});

 
