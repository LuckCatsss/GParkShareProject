import { Button, PageShell, SectionCard } from '../components/ui'

const NotFound = () => (
  <PageShell className="items-center justify-center px-5">
    <SectionCard className="space-y-3 text-center">
      <p className="text-lg font-semibold">页面不存在</p>
      <p className="text-sm text-ink-500">请检查路由地址。</p>
      <Button variant="outline" onClick={() => (window.location.href = '/')}>
        返回首页
      </Button>
    </SectionCard>
  </PageShell>
)

export default NotFound
