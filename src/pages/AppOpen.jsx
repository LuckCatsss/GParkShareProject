import { useSearchParams } from 'react-router-dom'
import { Button, PageShell, SectionCard } from '../components/ui'
import { contentItems } from '../mock/data'

const AppOpen = () => {
  const [searchParams] = useSearchParams()
  const target = searchParams.get('target')
  const contentId = searchParams.get('id')
  const content = contentItems.find((item) => item.id === contentId)

  return (
    <PageShell className="items-center justify-center px-5">
      <SectionCard className="space-y-3 text-center">
        <p className="text-sm text-ink-500">Deep Link 模拟</p>
        <p className="text-lg font-semibold">已跳转 App 内页</p>
        <p className="text-sm text-ink-500">target: {target}</p>
        <p className="text-sm font-semibold">{content?.title || '未知内容'}</p>
        <Button variant="outline" onClick={() => window.history.back()}>
          返回上一页
        </Button>
      </SectionCard>
    </PageShell>
  )
}

export default AppOpen
