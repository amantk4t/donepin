<template>
    <div class="flex items-center justify-center min-h-screen">
        <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-auto">
            <div class="flex justify-center">
                <img src="@/assets/images/donepin-logo-dark.svg" />
            </div>
            <div class="flex justify-center">
                <p class="text-center text-default-light" data-pg-name="Sign Up">Create a free account and start your
                    first project!</p>
            </div>
            <div class="flex justify-center">
            </div>
            <form @submit="onSubmit" class="flex flex-col gap-2">
                <div class="flex flex-col gap-4 justify-between lg:flex-row">
                    <div class="w-full lg:w-64">
                        <label class="text-small">First Name:</label>
                        <input v-model="firstName" type="text" aria-label="Email" name="firstName" required="true"
                            placeholder="Your First Name" class="form-default w-full" />
                        <span class="text-red-500 text-xs pt-1 block">{{
                            errors.firstName
                        }}</span>
                    </div>
                    <div class="w-full lg:w-64">
                        <label class="text-small">Last Name:</label>
                        <input v-model="lastName" type="text" aria-label="Email" name="lastName" required="true"
                            placeholder="Your Last Name" class="form-default w-full" />
                        <span class="text-red-500 text-xs pt-1 block">{{
                            errors.lastName
                        }}</span>
                    </div>
                </div>
                <div class="flex flex-col gap-4 justify-between lg:flex-row">
                    <div class="justify-between text-sm w-full">
                        <label class="text-small">Email:</label>
                        <input v-model="email" type="email" aria-label="Email" name="email" required="true"
                            placeholder="Your Email Address" class="form-default w-full" />
                        <span class="text-red-500 text-xs pt-1 block">{{
                            errors.email
                        }}</span>
                    </div>
                </div>
                <div class="flex flex-col gap-4 justify-between lg:flex-row">
                    <div class="w-full lg:w-64">
                        <label class="text-small">Password:</label>
                        <input v-model="password" type="password" aria-label="Email" name="password" required="true"
                            placeholder="Type Your Password" class="form-default w-full" />
                        <span class="text-red-500 text-xs pt-1 block">{{
                            errors.password
                        }}</span>
                    </div>
                    <div class="w-full lg:w-64">
                        <label class="text-small">Repeat Password:</label>
                        <input v-model="confirmPassword" type="password" aria-label="Email" name="confirmPassword"
                            required="true" placeholder="Re-Type Your Password" class="form-default w-full" />
                        <span class="text-red-500 text-xs pt-1 block">{{
                            errors.confirmPassword
                        }}</span>
                    </div>
                </div>
                <LoadingButton :loading="isLoading" :textColor="'#000'">Sign up for Free</LoadingButton>
            </form>

        </div>
    </div>
</template>
<script setup lang="ts">
import { Form, useField, useForm } from 'vee-validate';
import { toFormValidator } from '@vee-validate/zod';
import * as zod from 'zod';
import { useMutation } from 'vue-query';
import { signUpUserFn } from '@/api/authApi';
import type { ISignUpInput } from '@/api/types';
import { createToast } from 'mosha-vue-toastify';
import router from '@/router';
import LoadingButton from '@/components/LoadingButton.vue';

import { useAuthStore } from '@/stores/authStore';
const authStore = useAuthStore();

const registerSchema = toFormValidator(
    zod
        .object({
            firstName: zod.string().min(1, 'Name is required'),
            lastName: zod.string().min(1, 'Name is required'),
            email: zod
                .string()
                .min(1, 'Email address is required')
                .email('Email Address is invalid'),
            password: zod
                .string()
                .min(1, 'Password is required')
                .min(8, 'Password must be more than 8 characters')
                .max(32, 'Password must be less than 32 characters'),
            confirmPassword: zod.string().min(1, 'Please confirm your password'),
        })
        .refine((data) => data.password === data.confirmPassword, {
            path: ['confirmPassword'],
            message: 'Passwords do not match',
        })
);

const { handleSubmit, errors, resetForm } = useForm({
    validationSchema: registerSchema,
});

const { value: firstName } = useField('firstName');
const { value: lastName } = useField('lastName');
const { value: email } = useField('email');
const { value: password } = useField('password');
const { value: confirmPassword } = useField('confirmPassword');

const { isLoading, mutate } = useMutation(
    (credentials: ISignUpInput) => signUpUserFn(credentials),
    {
        onError: (error) => {
            if (Array.isArray((error as any).response.data.error)) {
                (error as any).response.data.error.forEach((el: any) =>
                    createToast(el.message, {
                        position: 'top-right',
                        type: 'warning',
                    })
                );
            } else {
                createToast((error as any).response.data.message, {
                    position: 'top-right',
                    type: 'danger',
                });
            }
        },
        onSuccess: (data) => {
            if (data.data?.token) {
                authStore.setAuthUser(data.data._doc);
                createToast("Registerd, Please verify", {
                    position: 'top-right',
                });
                router.push({ name: 'signup-verify', query: { email: authStore.email } });
            } else if (data.error) {
                createToast(data.error[0].msg, {
                    position: 'top-right',
                    type: 'danger',
                });
            } else {
                createToast("Something went wrong", {
                    position: 'top-right',
                    type: 'danger',
                });
            }

        },
    }
);

const onSubmit = handleSubmit((values) => {
    authStore.setEmail(values.email);
    mutate({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
    });
    resetForm();
});
</script>