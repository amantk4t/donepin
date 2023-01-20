// import useAxios from "./axios";
// import type { createGroup } from "@/api/apiType.model";

// export default function useGroupApi() {
//   const { axiosGet, axiosPost, axiosDelete, axiosPatch } = useAxios();

//   const getGroup = () => axiosGet("user/getGroups");

//   const createdGroup = (credential: createGroup) =>
//     axiosPost("/user/createGroup", credential);

//   const getGroupByid = (groupId: any) =>
//     axiosGet(`/user/getGroupById/${groupId}`);

//   // const groupEdit = (credential: any , roleId: string, id: string) =>
//   //   axiosPatch(`user/editGroup/${id}/${roleId}`, credential);

//   const groupEdit = (groupId: any, credential: any) =>
//     axiosPatch(`/user/editGroup/${groupId}`, credential);

//   // const groupEdit = (groupId: any,id: string, credential: any) =>
//   //   axiosPatch(`/user/editGroup/${groupId}/${id}`, credential);

//   const deletedgroup = (groupId: number | undefined) =>
//     axiosDelete(`/user/deleteGroup/${groupId}`);

//   const addMemberGroup = (groupId: any | number, credential: any) =>
//     axiosPatch(`user/addGroupMember/${groupId}`, credential);

//   const deleteMemberGroup = (groupId: number, credential: any) =>
//     axiosPatch(`user/removeGroupMember/${groupId}`, credential);

//   return {
//     getGroup,
//     createdGroup,
//     groupEdit,
//     deletedgroup,
//     getGroupByid,
//     addMemberGroup,
//     deleteMemberGroup
//   };
// }

import authApi from "./authApi";

export const getGroup = async () => {
  const response = await authApi.get("/group/getGroups");
  return response;
};

export const createGroup = async (
  teamId: string,
  name: string,
  status: string,
  members: Array<Object>
) => {
  const response = await authApi.post("/group/createGroup", {
    teamId,
    name,
    status,
    members,
  });
  return response;
};

export const getGroupById = async (groupId: any) => {
  const response = await authApi.get(`/group/getGroupById/${groupId}`);
  return response;
};

export const editGroup = async (user: any, group: any) => {
  const response = await authApi.patch(`/group/editGroup/`, { group, user });
  return response;
};
