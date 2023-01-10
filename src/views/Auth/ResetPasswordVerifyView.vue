<template>
  <div class="flex items-center justify-center min-h-screen">
    <div class="dp-shadow flex flex-col gap-4 p-9 rounded-2xl w-96">
      <div class="flex justify-center">
        <img src="@/assets/images/donepin-logo-dark.svg" />
      </div>
      <div class="flex justify-center">
        <p class="text-center text-default-light">Verify your Email</p>
      </div>
      <form @submit="onSubmit" class="gap-2">
        <div class="flex flex-row gap-2">
          <input v-for="(n, index) in code" :key="index" type="text" pattern="\d*" :id="'input_' + index" maxlength="1"
            v-model="code[index]" @input="handleInput" @keypress="isNumber" @keydown.delete="handleDelete"
            @paste="onPaste" class="form-otp text-3xl w-full" />
        </div>
        <div>
          <a href="#" @click="resendOtp"
            class="hover:duration-200 hover:text-DPGREEN-500 text-DPGREY-500 text-small">Re-send OTP</a>
        </div>
        <LoadingButton :loading="isLoading" :textColor="'#000'">Verify</LoadingButton>
      </form>

    </div>
  </div>
</template>
<script setup lang="ts">
import { useForm, useField } from 'vee-validate';
import { useRoute } from 'vue-router';
import { useMutation, useQuery } from 'vue-query';
import { verifyEmailResendFn, verifyPasswordResetFn } from '@/api/authApi';
import router from '@/router';
import { createToast } from 'mosha-vue-toastify';
import type { IRestVerification } from '@/api/types';
import { useAuthStore } from '@/stores/authStore';

import LoadingButton from '@/components/LoadingButton.vue';
const authStore = useAuthStore();
const route = useRoute();


let code: string[] = Array(6);
let dataFromPaste: string[] | undefined;
const keysAllowed: string[] = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
];
function isNumber(event: Event) {

  (event.currentTarget as HTMLInputElement).value = "";
  const keyPressed: string = (event as KeyboardEvent).key;
  if (!keysAllowed.includes(keyPressed)) {
    event.preventDefault();
  }
}
function handleInput(event: Event) {
  const inputType = (event as InputEvent).inputType;
  let currentActiveElement = event.target as HTMLInputElement;
  if (inputType === "insertText")
    (currentActiveElement.nextElementSibling as HTMLElement)?.focus();
  if (inputType === "insertFromPaste" && dataFromPaste) {
    for (const num of dataFromPaste) {
      let id: number = parseInt(currentActiveElement.id.split("_")[1]);
      currentActiveElement.value = num;
      code[id] = num;
      if (currentActiveElement.nextElementSibling) {
        currentActiveElement =
          currentActiveElement.nextElementSibling as HTMLInputElement;
        (currentActiveElement.nextElementSibling as HTMLElement)?.focus();
      }
    }
  }
}
function handleDelete(event: Event) {
  //keydown event = move to previous element then only delete number
  let value = (event.target as HTMLInputElement).value;
  let currentActiveElement = event.target as HTMLInputElement;
  if (!value)
    (currentActiveElement.previousElementSibling as HTMLElement)?.focus();
}
function onPaste(event: Event) {
  dataFromPaste = (event as ClipboardEvent).clipboardData
    ?.getData("text")
    .trim()
    .split("");
  if (dataFromPaste) {
    for (const num of dataFromPaste) {
      if (!keysAllowed.includes(num)) event.preventDefault();
    }
  }
}
const { resetForm, setFieldValue, handleSubmit, errors } = useForm({});

const { mutate: setToken, isLoading } = useMutation(
  (vcode: number
  ) => verifyPasswordResetFn(vcode),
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
      console.log(response.error)
      if (response.message) {
        createToast(response?.message, {
          position: 'top-right',
          type: 'success'
        });
        router.push({ name: 'reset-password', query: { token: authStore.resetToken } });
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

const { mutate: setEmail} = useMutation(
    (vcode: string
    ) => verifyEmailResendFn(vcode),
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
        console.log(response.error)
        if (response.message) {
          createToast(response?.message, {
            position: 'top-right',
            type: 'success'
          });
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

const resendOtp = (() => {
  setEmail(String(route.query.email));
})

const onSubmit = handleSubmit((values) => {
  setToken(Number(code.join(""))),
    authStore.setResetToken(Number(code.join(""))),
    resetForm();
});


</script>
    