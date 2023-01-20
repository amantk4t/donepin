<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-96">
      <div class="flex justify-center">
        <img src="@/assets/images/donepin-logo-dark.svg" />
      </div>
      <div class="flex justify-center">
        <p class="text-center text-default-light">Login to your account!</p>
      </div>
      <form @submit="onSubmit" class="flex flex-col gap-2">
        <div>
          <label class="text-small">Email:</label>
          <input
            type="email"
            v-model="email"
            aria-label="Email"
            name="email"
            required="true"
            placeholder="Your Email Address"
            class="form-default w-full"
          />
          <span class="text-red-500 text-xs pt-1 block">{{
            errors.email
          }}</span>
        </div>
        <div>
          <label class="text-small">Password:</label>
          <input
            type="password"
            v-model="password"
            aria-label="Email"
            name="email"
            required="true"
            placeholder="Type your Password"
            class="focus:ring-DPGREEN-500 form-default w-full"
          />
          <span class="text-red-500 text-xs pt-1 block">{{
            errors.password
          }}</span>
        </div>
        <div>
          <router-link
            :to="{ name: 'reset' }"
            class="hover:duration-200 hover:text-DPGREEN-500 text-DPGREY-500 text-small"
            >Forgot Password?</router-link
          >
        </div>
        <div>
          <router-link
            :to="{ name: 'signup' }"
            class="hover:duration-200 hover:text-DPGREEN-500 text-DPGREY-500 text-small"
            >Sign up for Free</router-link
          >
          <LoadingButton :loading="isLoading" :textColor="'#000'"
            >Login</LoadingButton
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUpdate } from "vue";
import { Form, useField, useForm } from "vee-validate";
import { toFormValidator } from "@vee-validate/zod";
import * as zod from "zod";
import { useMutation, useQuery, useQueryClient } from "vue-query";
import { getMeFn, loginUserFn } from "@/api/authApi";
import type { ILoginInput } from "@/api/types";
import { createToast } from "mosha-vue-toastify";
import router from "@/router";
import { useAuthStore } from "@/stores/authStore";
import LoadingButton from "@/components/LoadingButton.vue";

const authStore = useAuthStore();

const loginSchema = toFormValidator(
  zod.object({
    email: zod
      .string()
      .min(1, "Email address is required")
      .email("Email Address is invalid"),
    password: zod
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be more than 8 characters")
      .max(32, "Password must be less than 32 characters"),
  })
);

const { handleSubmit, errors, resetForm } = useForm({
  validationSchema: loginSchema,
});

const { value: email } = useField("email");
const { value: password } = useField("password");

const authResult = useQuery("authUser", () => getMeFn(), {
  enabled: false,
  retry: 1,
});

const queryClient = useQueryClient();

// loaded when form is submitted
const { isLoading, mutate } = useMutation(
  (credentials: ILoginInput) => loginUserFn(credentials),
  {
    onError: (error) => {
      if (Array.isArray((error as any).response.data.error)) {
        (error as any).response.data.error.forEach((el: any) =>
          createToast(el.message, {
            position: "top-right",
            type: "warning",
          })
        );
      } else {
        createToast((error as any).response.data.message, {
          position: "top-right",
          type: "danger",
        });
      }
    },
    onSuccess: (data) => {
      if (data.data?.token && data.data.user?.isEmailVerified) {
        authStore.setToken(data.data?.token);
        authStore.setAuthUser(data.data.user);
        createToast("Successfully logged in", {
          position: "top-right",
          type: "success",
        });
        router.push({ path: "/dashboard" });
      } else if (data.data?.token && !data.data.user?.isEmailVerified) {
        authStore.setAuthUser(data.data.user);
        createToast("Verify your account first", {
          position: "top-right",
          type: "info",
        });
        router.push({
          name: "signup-verify",
          query: { email: authStore.authUser?.email },
        });
      } else {
        if (data.error) {
          createToast(data.error[0].msg, {
            position: "top-right",
            type: "danger",
          });
        } else {
          createToast("Something went wrong", {
            position: "top-right",
            type: "danger",
          });
        }
      }
    },
  }
);

const onSubmit = handleSubmit((values) => {
  mutate({
    email: values.email,
    password: values.password,
  });
  resetForm();
});
</script>
