import { useMutation } from "@tanstack/react-query";

import { updateAvatarUrl } from "../services/avatar.service";

export function useUpdateAvatarMutation() {
  return useMutation({
    mutationFn: (avatarUrl: string | null) => updateAvatarUrl(avatarUrl),
  });
}
