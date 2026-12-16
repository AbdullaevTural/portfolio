const YANDEX_ID_RE = /^\d{1,12}$/

function metrikaSnippet(id: string) {
  return `(function(m,e,t,r,i,k,a){
m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();
for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id=${id}','ym');
ym(${id},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});`
}

export default defineNuxtPlugin(() => {
  const id = String(useRuntimeConfig().public.yandexMetrikaId || '').trim()
  if (!YANDEX_ID_RE.test(id)) return

  useHead({
    script: [
      {
        key: 'yandex-metrika',
        innerHTML: metrikaSnippet(id),
        tagPriority: 'critical',
      },
    ],
    noscript: [
      {
        key: 'yandex-metrika-pixel',
        innerHTML: `<div><img src="https://mc.yandex.ru/watch/${id}" style="position:absolute;left:-9999px" alt=""></div>`,
      },
    ],
  })

  if (!import.meta.client) return

  const router = useRouter()
  let skipInitial = true
  router.afterEach((to) => {
    if (skipInitial) {
      skipInitial = false
      return
    }
    const ym = (window as Window & { ym?: (...args: unknown[]) => void }).ym
    ym?.(Number(id), 'hit', `${window.location.origin}${to.fullPath}`)
  })
})
