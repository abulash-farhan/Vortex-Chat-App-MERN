export const host = "http://localhost:5000";
export const registerRoute = `${host}/api/auth/register` ; // Define and export the full API route by combining the base URL (host) with the specific endpoint path
export const loginRoute = `${host}/api/auth/login`;
export const setAvatarRoute = `${host}/api/auth/setAvatar`;
export const allUsersRoute = `${host}/api/auth/allusers`;
export const sendMessageRoute = `${host}/api/messages/addmsg`;
export const getAllMessagesRoute = `${host}/api/messages/getmsg`;
