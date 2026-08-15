<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent, AuthFormField } from '@nuxt/ui'

const route = useRoute()
const userId = route.query.id as string | undefined

const loading = ref(false)
const errorMsg = ref('')

const employee = ref<null | {
  id: number
  name: string
  company: string
  position: string
  phone: string
  message: string
  photo: string
}>(null)

const fields: AuthFormField[] = [
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    required: true
  }
]

const schema = z.object({
  password: z.string().min(1, 'Password is required')
})

type Schema = z.output<typeof schema>

async function onSubmit(payload: FormSubmitEvent<Schema>) {
  if (!userId) {
    errorMsg.value = 'Missing employee ID in the URL.'
    return
  }

  loading.value = true
  errorMsg.value = ''

  try {
    employee.value = await $fetch('/api/verify', {
      method: 'POST',
      body: { id: userId, password: payload.data.password }
    })
  } catch (e) {
    errorMsg.value = 'Invalid password. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-4">
    <UPageCard v-if="!employee" class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        :fields="fields"
        :loading="loading"
        title="Login"
        description="Enter your credentials to access your account."
        icon="i-lucide-user"
        :submit="{ label: loading ? 'Verifying...' : 'Login' }"
        @submit="onSubmit"
      />

      <UAlert
        v-if="errorMsg"
        class="mt-4"
        color="error"
        variant="subtle"
        title="Error"
        :description="errorMsg"
      />
    </UPageCard>

    <div v-else class="relative flex items-center justify-center min-h-screen p-4 overflow-hidden">
      <img
        src="/photos/logo.webp"
        alt=""
        class="absolute inset-0 h-screen object-contain opacity-10 pointer-events-none select-none z-50"
      />

      <UPageCard class="flex justify-center items-center w-full max-w-sm">
        <template #header>
          <div class="flex flex-col items-center justify-center text-center gap-2 w-full m-auto self-stretch">
            <UAvatar
              :src="employee.photo"
              :alt="employee.name"
              class="mx-auto"
              size="3xl" 
              :ui="{root: 'size-40', image: 'size-40 rounded-lg object-cover object-top'}"
            />
    
            <h1 class="text-2xl font-bold">Hi, {{ employee.name }}👋</h1>
            <h2 class="font-semibold">{{ employee.company }}</h2>
          </div>
        </template>
  
        <div class="space-y-2 text-sm">
          <p><span class="font-medium">ID:</span> {{ employee.id }}</p>
          <p><span class="font-medium">Position:</span> {{ employee.position }}</p>
          <p><span class="font-medium">Phone:</span> {{ employee.phone }}</p>
        </div>
  
        <div class="w-full" v-if="employee.id != 11000003">
          <UButton
            :to="`/files/${employee.id}.pdf`"
            target="_blank"
            download
            icon="i-lucide-download"
            label="Download PDF"
            color="neutral"
            variant="subtle"
            block
            class="mt-4"
          />
        </div>
  
        <UAlert
          v-if="employee.id != 11000003"
          class="mt-4"
          color="success"
          variant="subtle"
          icon="i-heroicons-check-badge"
          :description="employee.message"
        />
      </UPageCard>
    </div>
  </div>
</template>