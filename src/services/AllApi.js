import { BaseUrl } from "./BaseUrl";
import CommonApi from "./CommonApi";

export const getTodo = async () => {
  return await CommonApi("get", `${BaseUrl}/todo`, "");
};

export const createTodo = async (reqBody) => {
  return await CommonApi("post", `${BaseUrl}/todo`, reqBody);
};
export const deleteTodo =async (id) => {
  return await CommonApi("delete", `${BaseUrl}/todo/${id}`, {});
};

export const editTodo =async (id,reqBody)=>{

    return await CommonApi ("put",`${BaseUrl}/todo/${id}`,reqBody)
}