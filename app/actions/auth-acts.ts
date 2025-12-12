'use server'

import { auth, signIn } from '@/app/actions/auth';
import { AuthError } from 'next-auth';
import passwordHash from 'password-hash'
import { SignupFormSchema, FormState } from '@/app/lib/definitions'
import { createUser } from '@/app/api/user'
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

export async function signup(state: FormState, formData: FormData) {
  // 1. Validate form fields
  const userData = {
    firstName: formData.get('first-name'),
    lastName: formData.get('last-name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    password: formData.get('password'),
  }

  const validatedFields = SignupFormSchema.safeParse(userData)
 
  // If any form fields are invalid, return early
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      payload: formData
    }
  }

  // 2. Prepare data for insertion into database
  const { firstName, lastName,  email, phone, password } = validatedFields.data
  const hashedPassword = passwordHash.generate(password)
 
  // 3. Insert the user into the database or call an Auth Library's API
  const user = await createUser({ firstName, lastName, email, phone, password: hashedPassword })

  if ('message' in user) {
    return { message: user.message }
  } else {
    await signIn('credentials', { email: formData.get('email'), password: formData.get('password'), redirectTo: '/account', redirect: true });
  }
}

export async function getSession() {
	const session = await auth();
	return session;
}
