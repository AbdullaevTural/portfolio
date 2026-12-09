<script setup lang="ts">
const { t } = useI18n()
const { site } = useContent()
const root = useReveal()

const hrRows = computed(() => [
  { label: t('hr.role'), value: site.value.role },
  { label: t('hr.employment'), value: site.value.hr.employment },
  { label: t('hr.format'), value: site.value.hr.workFormats.join(' · ') },
  { label: t('hr.workAuth'), value: site.value.hr.workAuth.join(', ') },
  { label: t('hr.experience'), value: site.value.hr.experienceLabel },
])
</script>

<template>
  <section id="contact" ref="root" class="reveal section-snap border-t border-white/[0.08] py-24 lg:py-32">
    <div class="section-shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <div>
        <h2 class="section-title reveal-item">{{ t('contact.title') }}</h2>
        <p class="section-lead reveal-item">
          {{ t('contact.lead') }}
        </p>
        <div class="reveal-item reveal-item--rule mt-8 h-px w-24 bg-gradient-to-r from-copper/45 to-transparent" aria-hidden="true" />

        <dl class="reveal-item mt-10 space-y-4 border-t border-white/[0.08] pt-8">
          <div class="flex flex-wrap gap-x-3 gap-y-1 text-sm">
            <dt class="w-36 shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-parchment-soft">{{ t('hr.email') }}</dt>
            <dd>
              <a :href="`mailto:${site.email}`" class="text-parchment hover:text-copper">
                {{ site.email }}
              </a>
            </dd>
          </div>
          <div
            v-for="(phone, index) in site.phones"
            :key="phone.href"
            class="flex flex-wrap gap-x-3 gap-y-1 text-sm"
          >
            <dt class="w-36 shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-parchment-soft">
              {{ index === 0 ? t('hr.phone') : '' }}
            </dt>
            <dd>
              <a :href="`tel:${phone.href}`" class="text-parchment hover:text-copper">
                {{ phone.display }}
              </a>
            </dd>
          </div>
          <div
            v-for="row in hrRows"
            :key="row.label"
            class="flex flex-wrap gap-x-3 gap-y-1 text-sm"
          >
            <dt class="w-36 shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-parchment-soft">{{ row.label }}</dt>
            <dd class="min-w-0 flex-1 font-light text-parchment">{{ row.value }}</dd>
          </div>
        </dl>

        <ul class="reveal-item mt-8 space-y-3">
          <li v-for="social in site.socials" :key="social.href">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="font-mono text-xs uppercase tracking-[0.2em] text-parchment-muted hover:text-copper"
            >
              {{ social.label }}
            </a>
          </li>
        </ul>
        <a
          :href="site.resumeHref"
          :download="site.resumeFilename"
          class="btn-ghost reveal-item mt-10 inline-flex"
        >
          {{ t('contact.resumeCta') }}
        </a>
      </div>

      <div class="reveal-item reveal-item--media">
        <ContactForm />
      </div>
    </div>
  </section>
</template>
