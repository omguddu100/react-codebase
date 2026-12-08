

import { useMutation } from "@tanstack/react-query";
import { authApis } from "./authApis";

export interface LoginPayload {
  email: string;
  password: string;
}

export function useAuthQueries() {
  const loginMutation = useMutation({
    mutationFn: ({ email, password }: LoginPayload) => 
      authApis.login(email, password),
  });

  return {
    loginMutation,
  };
}