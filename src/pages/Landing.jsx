import { useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { contentItems, shareChannels, users } from '../mock/data'
import { Badge, Button, PageShell, SectionCard, Toast } from '../components/ui'
import { getChannelLabel } from '../utils/share'

const Landing = () => {
  const { shareId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)
  const contentId = searchParams.get('contentId') || 'content-1'
  const sharerId = searchParams.get('sharerId') || 'u-100'
  const channel = searchParams.get('channel') || 'external'
  const content = contentItems.find((item) => item.id === contentId)
  const sharer = users.find((item) => item.id === sharerId)

  const baseInfo = useMemo(() => {
    return [
      { label: '分享来源', value: getChannelLabel(channel) },
      { label: '分享人', value: sharer?.name || '未知' },
      { label: '分享编号', value: shareId }
    ]
  }, [channel, sharer?.name, shareId])

  const handleOpenApp = () => {
    const installed = localStorage.getItem('installed') === 'true'
    if (installed) {
      navigate(`/app/open?target=content&id=${contentId}`)
      return
    }
    setToast({
      tone: 'warning',
      message: '检测到未安装 App，请先下载后打开。'
    })
    setTimeout(() => setToast(null), 2200)
  }

  if (!content) {
    return (
      <PageShell className="items-center justify-center px-5">
        <SectionCard className="text-center">
          <p className="text-sm text-ink-500">分享链接无效或内容已下架。</p>
        </SectionCard>
      </PageShell>
    )
  }

  return (
    <PageShell>
      <header className="space-y-2 px-5 py-4">
        <p className="text-xs text-ink-500">Web 落地页 /s/:shareId</p>
        <h1 className="text-lg font-semibold text-ink-900">{content.title}</h1>
        <div className="flex flex-wrap gap-2">
          {content.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </header>

      <main className="flex-1 space-y-4 px-5 pb-28">
        <SectionCard className="space-y-2">
          <p className="text-sm font-semibold">基础信息</p>
          {baseInfo.map((item) => (
            <div key={item.label} className="flex justify-between text-xs text-ink-500">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
          ))}
        </SectionCard>

        <SectionCard className="space-y-3">
          <p className="text-sm font-semibold">内容摘要（部分开放）</p>
          <p className="text-sm text-ink-700 leading-relaxed">{content.summary}</p>
          <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-3 text-xs text-ink-500">
            <p>更多内容已折叠，打开 App 可查看完整信息。</p>
          </div>
        </SectionCard>

        <SectionCard className="space-y-3">
          <p className="text-sm font-semibold">分享渠道提示</p>
          <div className="flex gap-3 overflow-x-auto">
            {shareChannels.map((item) => (
              <div key={item.key} className="min-w-[120px] rounded-2xl border border-slate-100 bg-white p-3">
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="text-xs text-ink-500">{item.description}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </main>

      <div className="fixed bottom-0 left-0 right-0 mx-auto flex w-full max-w-md flex-col gap-2 border-t border-slate-200 bg-white px-5 py-4">
        <Button onClick={handleOpenApp}>打开 App 查看完整内容</Button>
        <Button variant="outline" onClick={() => localStorage.setItem('installed', 'true')}>
          模拟已安装 App
        </Button>
      </div>

      {toast ? (
        <div className="fixed bottom-24 left-0 right-0 mx-auto w-full max-w-md px-5">
          <Toast tone={toast.tone} message={toast.message} />
        </div>
      ) : null}
    </PageShell>
  )
}

export default Landing
