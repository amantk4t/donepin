<template>
    <div class="flex items-center justify-center min-h-screen">
        <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-96">
            <div class="flex justify-center">
                <img src="@/assets/images/donepin-logo-dark.svg" />
            </div>
            <div class="flex justify-center">
            </div>
            <div class="flex justify-center">
                <p class="text-center text-default-light">Please enter your new Password</p>
            </div>
            <form @submit="onSubmit" class="flex flex-col gap-2">

                <div>
                    <label class="text-small">Password:</label>
                    <input type="password" v-model="newPassword" aria-label="newPassword" name="newPassword"
                        required="true" placeholder="Type your new Password" class="form-default w-full" />
                    <span class="text-red-500 text-xs pt-1 block">{{
                        errors.newPassword
                    }}</span>
                </div>
                <div>
                    <label class="text-small">Repeat Password:</label>
                    <input type="password" v-model="confirmPassword" aria-label="confirmPassword" name="confirmPassword"
                        required="true" placeholder="Repeat your new Password" class="form-default w-full" />
                    <span class="text-red-500 text-xs pt-1 block">{{
                        errors.confirmPassword
                    }}</span>
                </div>

                <LoadingButton :loading="isLoading" :textColor="'#000'">Reset Password</LoadingButton>

            </form>

        </div>
    </div>
</template>
<script setup lang="ts">
import { Form, useField, useForm } from 'vee-validate';
import { toFormValidator } from '@vee-validate/zod';
import * as zod from 'zod';
import { useMutation } from 'vue-query';
import { createToast } from 'mosha-vue-toastify';
import router from '@/router';
import LoadingButton from '@/components/LoadingButton.vue';
import type { IRestPassword } from '@/api/types';
import { passwordResetFn } from '@/api/authApi';
import { useAuthStore } from '@/stores/authStore';
import { useRoute } from 'vue-router';

const authStore = useAuthStore();
const route = useRoute()

const resetSchema = toFormValidator(
    zod
        .object({
            newPassword: zod
                .string()
                .min(1, 'Password is required')
                .min(8, 'Password must be more than 8 characters')
                .max(32, 'Password must be less than 32 characters'),
            confirmPassword: zod.string().min(1, 'Please confirm your password'),
        })
        .refine((data) => data.newPassword === data.confirmPassword, {
            path: ['confirmPassword'],
            message: 'Passwords do not match',
        })
);
console.log(route.query.token)

const { handleSubmit, errors, resetForm } = useForm({
    validationSchema: resetSchema,
});
const { value: newPassword } = useField('newPassword');
const { value: confirmPassword } = useField('confirmPassword');

const { isLoading, mutate } = useMutation(
    (credentials: IRestPassword) => passwordResetFn(credentials),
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
            console.log(data)
            if (data.message) {
                createToast("Password changed", {
                    position: 'top-right',
                });
                router.push({ name: 'password-changed' });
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
    mutate({
        resetPasswordToken: Number(route.query.token),
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
    });
    resetForm();
});
</script>