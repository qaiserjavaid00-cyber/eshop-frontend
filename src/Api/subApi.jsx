import axios from "axios"
// const BASE_URL = "http://localhost:8000";
// const BASE_URL = "https://eshop-backend-production-edc1.up.railway.app";
const BASE_URL = import.meta.env.VITE_BASE_URL;
export const createSubAPI = async (subData) => {

    const response = await axios.post(
        `${BASE_URL}/sub/create`, subData,
        {
            withCredentials: true,
        }
    );
    console.log(response.data)
    return response.data;

}

export const getAllsubsAPI = async () => {

    const response = await axios.get(`${BASE_URL}/sub/list`,
        {
            withCredentials: true,
        }
    );
    console.log(response.data)
    return response.data;

}

export const deleteSubAPI = async (subID) => {

    const response = await axios.delete(
        `${BASE_URL}/sub/${subID}`,
        {
            withCredentials: true,
        }
    );
    console.log(response.data)
    return response.data;

}


export const getSingleSubAPI = async (parentID) => {

    const response = await axios.get(
        `${BASE_URL}/sub/${parentID}`,
        {
            withCredentials: true,
        }
    );
    console.log(response.data)
    return response.data;

}


