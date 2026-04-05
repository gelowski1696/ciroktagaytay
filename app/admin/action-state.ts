export interface AdminAuthState {
  error: string | null;
}

export interface AdminMutationState {
  error: string | null;
  success: string | null;
}

export const initialAdminAuthState: AdminAuthState = {
  error: null,
};

export const initialAdminMutationState: AdminMutationState = {
  error: null,
  success: null,
};
