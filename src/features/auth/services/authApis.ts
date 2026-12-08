import { api } from "@/lib/axiosInstance";


export const authApis ={
    login: (email: string, password: string): Promise<void> => {
        return api.post('/auth/login', { email, password });
    }
}
// export const authApis = {
//   login: (email: string, password: string): Promise<{ token: string }> => {
//     return api.post('/auth/login', { email, password });
//   },
// };