<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const formRef = ref<HTMLFormElement | null>(null)
const consentGiven = ref(false)
const consentError = ref(false)
const submitting = ref(false)
const status = ref<{ kind: 'idle' | 'sending' | 'success' | 'error'; title: string; paragraph: string }>({
  kind: 'idle',
  title: '',
  paragraph: '',
})
const fieldErrors = reactive({
  name: '',
  email: '',
  message: '',
})

const MAX_NAME = 100
const MAX_EMAIL = 254
const MAX_MESSAGE = 2000

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const clearFieldError = (field: keyof typeof fieldErrors) => {
  if (fieldErrors[field]) fieldErrors[field] = ''
}

const sendEmail = async (event: Event) => {
  event.preventDefault()
  if (!formRef.value) return

  const formData = new FormData(formRef.value)
  const nameValue = String(formData.get('user_name') || '').trim()
  const emailValue = String(formData.get('user_email') || '').trim()
  const messageValue = String(formData.get('message') || '').trim()
  const honeypot = String(formData.get('website') || '').trim()

  // Silent success for bots that fill the honeypot.
  if (honeypot) {
    status.value = {
      kind: 'success',
      title: t('contact.successTitle'),
      paragraph: t('contact.successText'),
    }
    return
  }

  fieldErrors.name = !nameValue
    ? t('contact.errName')
    : nameValue.length > MAX_NAME
      ? t('contact.errNameLength')
      : ''
  fieldErrors.email = !emailValue
    ? t('contact.errEmail')
    : !isValidEmail(emailValue) || emailValue.length > MAX_EMAIL
      ? t('contact.errEmailInvalid')
      : ''
  fieldErrors.message = !messageValue
    ? t('contact.errMessage')
    : messageValue.length > MAX_MESSAGE
      ? t('contact.errMessageLength')
      : ''

  if (fieldErrors.name || fieldErrors.email || fieldErrors.message) return

  if (!consentGiven.value) {
    consentError.value = true
    return
  }

  submitting.value = true
  status.value = {
    kind: 'sending',
    title: t('contact.sendingStatus'),
    paragraph: '',
  }

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: nameValue,
        email: emailValue,
        message: messageValue,
        consent: true,
        website: '',
      },
    })

    status.value = {
      kind: 'success',
      title: t('contact.successTitle'),
      paragraph: t('contact.successText'),
    }
    formRef.value.reset()
    consentGiven.value = false
  } catch {
    status.value = {
      kind: 'error',
      title: t('contact.errorTitle'),
      paragraph: t('contact.errorText'),
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div>
    <div
      v-if="status.kind === 'success'"
      class="surface-panel rounded-[2px] border-copper/30 px-5 py-6"
      role="status"
    >
      <p class="font-display text-2xl font-medium tracking-[-0.02em] text-parchment">{{ status.title }}</p>
      <p class="mt-2 font-light text-parchment-muted">{{ status.paragraph }}</p>
    </div>

    <form
      v-else
      ref="formRef"
      class="space-y-5"
      novalidate
      @submit="sendEmail"
    >
      <!-- Honeypot: hidden from users, filled by many bots -->
      <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            name="website"
            type="text"
            tabindex="-1"
            autocomplete="off"
          >
        </label>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <label class="block text-sm">
          <span class="text-parchment-muted">{{ t('contact.name') }}</span>
          <input
            name="user_name"
            type="text"
            autocomplete="name"
            :maxlength="MAX_NAME"
            class="mt-2 w-full rounded-[2px] border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-parchment transition-colors duration-400 ease-editorial placeholder:text-parchment-soft focus:border-copper/40 focus:outline-none"
            :placeholder="t('contact.namePlaceholder')"
            @input="clearFieldError('name')"
          >
          <span v-if="fieldErrors.name" class="mt-1 block text-sm text-copper">{{ fieldErrors.name }}</span>
        </label>

        <label class="block text-sm">
          <span class="text-parchment-muted">{{ t('contact.email') }}</span>
          <input
            name="user_email"
            type="email"
            autocomplete="email"
            :maxlength="MAX_EMAIL"
            class="mt-2 w-full rounded-[2px] border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-parchment transition-colors duration-400 ease-editorial placeholder:text-parchment-soft focus:border-copper/40 focus:outline-none"
            :placeholder="t('contact.emailPlaceholder')"
            @input="clearFieldError('email')"
          >
          <span v-if="fieldErrors.email" class="mt-1 block text-sm text-copper">{{ fieldErrors.email }}</span>
        </label>
      </div>

      <label class="block text-sm">
        <span class="text-parchment-muted">{{ t('contact.message') }}</span>
        <textarea
          name="message"
          rows="5"
          :maxlength="MAX_MESSAGE"
          class="mt-2 w-full rounded-[2px] border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-parchment transition-colors duration-400 ease-editorial placeholder:text-parchment-soft focus:border-copper/40 focus:outline-none"
          :placeholder="t('contact.messagePlaceholder')"
          @input="clearFieldError('message')"
        />
        <span v-if="fieldErrors.message" class="mt-1 block text-sm text-copper">{{ fieldErrors.message }}</span>
      </label>

      <label class="flex items-start gap-3 text-sm text-parchment-muted">
        <input
          v-model="consentGiven"
          type="checkbox"
          class="mt-1 h-4 w-4 accent-copper"
          @change="consentError = false"
        >
        <span>
          {{ t('contact.consent') }}
          <NuxtLink :to="localePath('/privacy-policy')" class="text-copper underline-offset-2 hover:underline">
            {{ t('contact.privacy') }}
          </NuxtLink>
        </span>
      </label>
      <p v-if="consentError" class="text-sm text-copper">{{ t('contact.consentError') }}</p>

      <p v-if="status.kind === 'sending' || status.kind === 'error'" class="text-sm text-parchment-muted" role="status">
        <span class="font-medium text-parchment">{{ status.title }}</span>
        <span v-if="status.paragraph"> — {{ status.paragraph }}</span>
      </p>

      <button type="submit" class="btn-primary" :disabled="submitting">
        {{ submitting ? t('contact.sending') : t('contact.submit') }}
      </button>
    </form>
  </div>
</template>
