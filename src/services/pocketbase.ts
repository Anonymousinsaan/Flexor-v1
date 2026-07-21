import PocketBase from 'pocketbase';

const POCKETBASE_URL = import.meta.env.VITE_POCKETBASE_URL || 'https://pocketbase.flexor.io';

export const pb = new PocketBase(POCKETBASE_URL);

export interface PocketBaseUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
}

export async function authenticateWithEmail(email: string, password: string): Promise<PocketBaseUser> {
  const authData = await pb.collection('users').authWithPassword(email, password);
  return {
    id: authData.record.id,
    email: authData.record.email,
    name: authData.record.name || authData.record.email.split('@')[0],
    avatarUrl: authData.record.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${authData.record.email}`,
  };
}

export async function registerUser(email: string, password: string, name: string): Promise<PocketBaseUser> {
  const record = await pb.collection('users').create({
    email,
    password,
    passwordConfirm: password,
    name,
  });
  return {
    id: record.id,
    email: record.email,
    name: record.name || record.email.split('@')[0],
    avatarUrl: record.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${record.email}`,
  };
}

export async function logoutPocketBase(): Promise<void> {
  pb.authStore.clear();
}

export function isAuthenticatedPocketBase(): boolean {
  return pb.authStore.isValid;
}

export function getCurrentPocketBaseUser(): PocketBaseUser | null {
  if (!pb.authStore.isValid || !pb.authStore.record) return null;
  return {
    id: pb.authStore.record.id,
    email: pb.authStore.record.email,
    name: pb.authStore.record.name || pb.authStore.record.email.split('@')[0],
    avatarUrl: pb.authStore.record.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${pb.authStore.record.email}`,
  };
}
