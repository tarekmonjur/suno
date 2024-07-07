'use server';

export async function doSignup(formData: FormData) {
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  };
  console.log(payload);
}
