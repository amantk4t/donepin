<template>
  <div class="flex justify-end">
    <button type="submit" class="button-default" :disabled="loading">
      <div v-if="loading">
      <Spinner />
      </div>
      <span v-else :class="`${textColor}`"><slot></slot></span>    
    </button>
  </div>

</template>

<script setup lang="ts">
import Spinner from '@/components/icons/Spinner.vue';
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  btnColor: {
    type: String,
    default: '#FFFFFF',
  },
  textColor: {
    type: String,
    default: '#000',
  },
});
</script>
