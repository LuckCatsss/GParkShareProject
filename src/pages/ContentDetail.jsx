import { useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { contentItems, shareChannels, users } from '../mock/data'
import { Badge, BottomSheet, Button, Divider, PageShell, SectionCard, Skeleton } from '../components/ui'
import { buildShareLink } from '../utils/share'

const statusLabels = {
  normal: '正常',
  loading: '加载中',
  empty: '空状态',
  error: '错误',
  forbidden: '无权限',
  removed: '已下架'
}

const ContentDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [shareOpen, setShareOpen] = useState(false)
  const status = searchParams.get('state') || 'normal'
  const content = contentItems.find((item) => item.id === (id || 'content-1'))
  const sharer = users[0]

  const shareLink = useMemo(() => {
    return buildShareLink({ contentId: content?.id ?? 'content-1', sharerId: sharer.id, channel: 'external' })
  }, [content?.id, sharer.id])

  const handleSelectChannel = (channel) => {
    if (channel === 'external' || channel === 'copy') {
      return
    }
    navigate(`/share/select?channel=${channel}&contentId=${content?.id ?? 'content-1'}`)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareLink)
  }

  const handleStatusChange = (next) => {
    if (next === 'normal') {
      searchParams.delete('state')
    } else {
      searchParams.set('state', next)
    }
    setSearchParams(searchParams)
  }

  const renderBody = () => {
    if (status === 'loading') {
      return (
        <div className="space-y-4">
          <Skeleton className="h-40" />
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-24" />
        </div>
      )
    }

    if (status === 'empty') {
      return (
        <SectionCard className="text-center">
          <p className="text-sm text-ink-500">暂无内容，邀请同事发布第一篇内容吧。</p>
        </SectionCard>
      )
    }

    if (status === 'error') {
      return (
        <SectionCard className="text-center">
          <p className="text-sm text-ink-500">加载失败，请稍后重试。</p>
          <Button className="mt-3" variant="outline">
            重新加载
          </Button>
        </SectionCard>
      )
    }

    if (status === 'forbidden') {
      return (
        <SectionCard className="text-center">
          <p className="text-sm text-ink-500">你没有查看此内容的权限。</p>
          <Button className="mt-3" variant="outline">
            申请权限
          </Button>
        </SectionCard>
      )
    }

    if (status === 'removed') {
      return (
        <SectionCard className="text-center">
          <p className="text-sm text-ink-500">该内容已下架或被作者删除。</p>
        </SectionCard>
      )
    }

    return (
      <div className="space-y-4">
        <SectionCard className="space-y-3">
          <img className="h-44 w-full rounded-2xl object-cover" src={content?.cover} alt={content?.title} />
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {content?.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <h1 className="text-xl font-semibold text-ink-900 text-balance">{content?.title}</h1>
            <p className="text-xs text-ink-500">{content?.author} · 更新于 {content?.updatedAt}</p>
            <p className="text-sm text-ink-700 leading-relaxed">{content?.summary}</p>
          </div>
        </SectionCard>
        <SectionCard className="space-y-3">
          <p className="text-sm font-semibold">阅读数据</p>
          <div className="flex justify-between text-sm text-ink-500">
            <span>阅读 {content?.stats.reads}</span>
            <span>分享 {content?.stats.shares}</span>
            <span>收藏 {content?.stats.saves}</span>
          </div>
        </SectionCard>
        <SectionCard className="space-y-4">
          {content?.sections.map((section) => (
            <div key={section.title} className="space-y-2">
              <p className="text-sm font-semibold text-ink-900">{section.title}</p>
              <p className="text-sm text-ink-700 leading-relaxed">{section.body}</p>
              <Divider />
            </div>
          ))}
        </SectionCard>
      </div>
    )
  }

  return (
    <PageShell>
      <header className="flex items-center justify-between px-5 py-4">
        <div>
          <p className="text-xs text-ink-500">内容详情 /content/:id</p>
          <p className="text-lg font-semibold">内容分享原型</p>
        </div>
        <Button onClick={() => setShareOpen(true)}>分享</Button>
      </header>

      <div className="flex gap-2 overflow-x-auto px-5 pb-3">
        {Object.entries(statusLabels).map(([key, label]) => (
          <button
            key={key}
            className={`rounded-full px-3 py-1 text-xs ${status === key ? 'bg-ink-900 text-white' : 'bg-slate-200 text-ink-500'}`}
            onClick={() => handleStatusChange(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <main className="flex-1 space-y-4 px-5 pb-24">{renderBody()}</main>

      <BottomSheet open={shareOpen} onClose={() => setShareOpen(false)}>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">分享方式</p>
            <p className="text-xs text-ink-500">选择频道，生成带参数的分享链接</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {shareChannels.map((channel) => (
              <button
                key={channel.key}
                className="flex flex-col items-start gap-2 rounded-2xl border border-slate-100 bg-slate-50 p-3 text-left transition hover:border-ink-900"
                onClick={() => handleSelectChannel(channel.key)}
              >
                <p className="text-sm font-semibold">{channel.label}</p>
                <p className="text-xs text-ink-500">{channel.description}</p>
              </button>
            ))}
          </div>
          <SectionCard className="space-y-2">
            <p className="text-xs text-ink-500">分享链接（external/copy）</p>
            <p className="break-all text-xs text-ink-700">{shareLink}</p>
            <div className="flex gap-2">
              <Button className="flex-1" variant="outline" onClick={handleCopy}>
                复制链接
              </Button>
              <Button className="flex-1" variant="ghost" onClick={() => navigate(`/s/share-${content?.id}?contentId=${content?.id}&sharerId=${sharer.id}&channel=external`)}>
                预览落地页
              </Button>
            </div>
          </SectionCard>
        </div>
      </BottomSheet>
    </PageShell>
  )
}

export default ContentDetail
