import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { communities, contentItems, groups, users } from '../mock/data'
import { useDebounce } from '../components/hooks'
import {
  Badge,
  Button,
  Input,
  Modal,
  PageShell,
  SectionCard,
  Textarea,
  Toast
} from '../components/ui'
import { buildShareLink, getChannelLabel } from '../utils/share'

const recentTargets = ['u-101', 'g-200', 'c-301']

const getTargetsByChannel = (channel) => {
  if (channel === 'inside_group') return groups
  if (channel === 'community') return communities
  return users
}

const ShareSelect = () => {
  const navigate = useNavigate()
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const channel = params.get('channel') || 'inside_friend'
  const contentId = params.get('contentId') || 'content-1'
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [note, setNote] = useState('')
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const debouncedQuery = useDebounce(query, 350)
  const content = contentItems.find((item) => item.id === contentId)
  const sharerId = users[0].id

  const options = useMemo(() => getTargetsByChannel(channel), [channel])

  const filtered = useMemo(() => {
    if (!debouncedQuery) return options
    return options.filter((item) => item.name.toLowerCase().includes(debouncedQuery.toLowerCase()))
  }, [options, debouncedQuery])

  const recent = options.filter((item) => recentTargets.includes(item.id))
  const shareLink = buildShareLink({ contentId, sharerId, channel })

  const handleSend = () => {
    setSending(true)
    setTimeout(() => {
      const success = Math.random() > 0.25
      setSending(false)
      setModalOpen(false)
      if (success) {
        setToast({ tone: 'success', message: '发送成功，已同步到消息列表。' })
      } else {
        setToast({
          tone: 'error',
          message: '发送失败，请复制链接手动发送。',
          actionLabel: '复制链接',
          onAction: async () => {
            await navigator.clipboard.writeText(shareLink)
            setToast({ tone: 'success', message: '链接已复制，去发送给对方吧。' })
          }
        })
      }
      setTimeout(() => setToast(null), 2500)
    }, 1200)
  }

  return (
    <PageShell>
      <header className="flex items-center justify-between px-5 py-4">
        <div>
          <p className="text-xs text-ink-500">站内选择对象</p>
          <p className="text-lg font-semibold">分享给{getChannelLabel(channel)}</p>
        </div>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          返回
        </Button>
      </header>

      <main className="flex-1 space-y-4 px-5 pb-24">
        <SectionCard className="space-y-3">
          <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索名字/群/社区" />
          <div className="flex flex-wrap gap-2">
            <Badge>支持搜索与防抖</Badge>
            <Badge>单选发送</Badge>
          </div>
        </SectionCard>

        <SectionCard className="space-y-3">
          <p className="text-sm font-semibold">最近联系人</p>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {recent.map((item) => (
              <button
                key={item.id}
                className={`flex min-w-[110px] flex-col gap-1 rounded-2xl border px-3 py-2 text-left text-xs ${
                  selected?.id === item.id ? 'border-ink-900' : 'border-slate-200'
                }`}
                onClick={() => setSelected(item)}
              >
                <p className="text-sm font-semibold">{item.name}</p>
                {'memberCount' in item ? (
                  <p className="text-ink-500">{item.memberCount} 人</p>
                ) : (
                  <p className="text-ink-500">{item.title || '内容同行'}</p>
                )}
              </button>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="space-y-3">
          <p className="text-sm font-semibold">全部列表</p>
          {filtered.length === 0 ? (
            <p className="text-sm text-ink-500">没有匹配结果</p>
          ) : (
            <div className="space-y-2">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  className={`flex w-full items-center justify-between rounded-2xl border px-3 py-2 text-left text-sm transition ${
                    selected?.id === item.id ? 'border-ink-900 bg-slate-50' : 'border-slate-200'
                  }`}
                  onClick={() => setSelected(item)}
                >
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    {'memberCount' in item ? (
                      <p className="text-xs text-ink-500">{item.memberCount} 人</p>
                    ) : (
                      <p className="text-xs text-ink-500">{item.title || '内容同行'}</p>
                    )}
                  </div>
                  <span className="text-xs text-ink-500">单选</span>
                </button>
              ))}
            </div>
          )}
        </SectionCard>
      </main>

      <div className="fixed bottom-0 left-0 right-0 mx-auto flex w-full max-w-md items-center gap-3 border-t border-slate-200 bg-white px-5 py-4">
        <div className="flex-1">
          <p className="text-xs text-ink-500">已选</p>
          <p className="text-sm font-semibold">{selected ? selected.name : '请选择对象'}</p>
        </div>
        <Button disabled={!selected} onClick={() => setModalOpen(true)}>
          确认发送
        </Button>
      </div>

      <Modal open={modalOpen}>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">确认发送</p>
            <p className="text-xs text-ink-500">分享卡片预览 + 附言</p>
          </div>
          <SectionCard className="space-y-2">
            <p className="text-xs text-ink-500">分享卡片</p>
            <p className="text-sm font-semibold">{content?.title}</p>
            <p className="text-xs text-ink-500">发送给 {selected?.name}</p>
          </SectionCard>
          <Textarea
            rows={3}
            placeholder="添加附言（可选）"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          <div className="flex gap-2">
            <Button className="flex-1" variant="outline" onClick={() => setModalOpen(false)}>
              取消
            </Button>
            <Button className="flex-1" onClick={handleSend} disabled={sending}>
              {sending ? '发送中...' : '发送'}
            </Button>
          </div>
        </div>
      </Modal>

      {toast ? (
        <div className="fixed bottom-24 left-0 right-0 mx-auto w-full max-w-md px-5">
          <Toast tone={toast.tone} message={toast.message} actionLabel={toast.actionLabel} onAction={toast.onAction} />
        </div>
      ) : null}
    </PageShell>
  )
}

export default ShareSelect
