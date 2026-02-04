import { Route, Routes } from 'react-router-dom'
import ContentDetail from './pages/ContentDetail'
import ShareSelect from './pages/ShareSelect'
import Landing from './pages/Landing'
import AppOpen from './pages/AppOpen'
import NotFound from './pages/NotFound'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ContentDetail />} />
      <Route path="/content/:id" element={<ContentDetail />} />
      <Route path="/share/select" element={<ShareSelect />} />
      <Route path="/s/:shareId" element={<Landing />} />
      <Route path="/app/open" element={<AppOpen />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
