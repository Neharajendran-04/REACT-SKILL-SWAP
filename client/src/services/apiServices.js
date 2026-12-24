import axiosService from "../api/axiosServices";


// register a new user
export const setUserApi = async(newUser) => {
  return await axiosService('POST', '/users', newUser)
}

// check existing user
export const getUserApi = async(userEmail) => {
  return await axiosService('GET', `/users?email=${userEmail}`)
}

// login user
export const loginApi = async(email) => {
  return await axiosService('GET', `/users?email=${email}`)
}

//fetch user by id
export const getUserByIdApi = async(userId) => {
  return await axiosService('GET', `/users/${userId}`)
}

//update user by id
export const updateUserApi = async(userId, remData) => {
  return await axiosService('PATCH', `/users/${userId}`, remData)
}

//get all users
export const getAllUsersApi = async() => {
  return await axiosService('GET', '/users')
}

// get all skills
export const getAllSkillsApi = async() => {
  return await axiosService('GET', '/skills')
}

// send request api
export const sendRequestApi = async(reqData) => {
  return await axiosService('POST', '/requests', reqData)
}

// get requests api
export const getRequestsApi = async () => {
  return await axiosService('GET', '/requests')
}

// update requests api
export const updateRequestApi = async (requestId, updateData) => {
  return await axiosService('PATCH', `/requests/${requestId}`, updateData)
}
// add skill api 

export const addSkillApi = async (skillData) => {
  return await axiosService('POST', '/skills', skillData)
}

// delete requests api
// delete request api
export const deleteRequestApi = async (requestId) => {
  return await axiosService('DELETE', `/requests/${requestId}`)
}