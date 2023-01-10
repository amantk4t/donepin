<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-96">
      <div class="flex justify-center">
        <img src="@/assets/images/donepin-logo-dark.svg" />
      </div>
      <div class="flex justify-center">
      </div>
      <div class="flex justify-center">
        <p class="text-center text-default-light">Please enter your Email. You will receive a link to your Email
          where you can reset your password.</p>
      </div>
      <form @submit="onSubmit" class="flex flex-col gap-2">
        <div>
          <label class="text-small">Email:</label>
          <input type="email" v-model="email" aria-label="Email" name="email" required="true"
            placeholder="Your Email Address" class="form-default w-full" />
        </div>
        <div class="flex justify-end">
          <LoadingButton :loading="false" :textColor="'#000'">Send</LoadingButton>
        </div>
      </form>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
import { toFormValidator } from '@vee-validate/zod';
import * as zod from 'zod';
import { useForm, useField } from 'vee-validate';
import { useRoute } from 'vue-router';
import { useMutation } from 'vue-query';
import { forgotPasswordFn } from '@/api/authApi';
import router from '@/router';
import { createToast } from 'mosha-vue-toastify';
import LoadingButton from '@/components/LoadingButton.vue';

import { useAuthStore } from '@/stores/authStore';

const authStore = useAuthStore();
const route = useRoute();
const { emailForgot } = route.params;

const verifyEmailSchema = toFormValidator(
  zod.object({
    email: zod
      .string()
      .min(1, 'Email address is required')
      .email('Email Address is invalid'),
  })
);
function login() {

}
const { resetForm, setFieldValue, handleSubmit, errors } = useForm({
  validationSchema: verifyEmailSchema,
});

const { value: email } = useField('email');

const { mutate: setEmail, isLoading } = useMutation(

  (email: string) => forgotPasswordFn(email),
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
    onSuccess: (response) => {
      if (response.message) {
        createToast(response?.message, {
          position: 'top-right',
          type: 'success'
        });
        router.push({ name: 'reset-verify', query: { email: authStore.email } });

      } else if (response.error) {
        createToast(response.error[0].msg, {
          position: 'top-right',
          type: 'danger'
        });
        resetForm()
      } else {
        createToast("Something went wrong", {
          position: 'top-right',
          type: 'danger'
        });
        resetForm()
      }
    },
  }
);

const onSubmit = handleSubmit((values) => {
  setEmail(values.email);
  authStore.setEmail(values.email)
  resetForm();
});

onMounted(() => {
  if (emailForgot) {
    setFieldValue('email', email);
  }
});
</script>

