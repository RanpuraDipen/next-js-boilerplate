import { BaseApi } from "@/lib/api/BaseApi";
import { User } from "../types";

class UserService extends BaseApi {
  getUserById(id: string): Promise<User> {
    return this.request<User>(`/users/${id}`);
  }

  updateUser(id: string, data: Partial<User>): Promise<User> {
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
}

export const userService = new UserService();
