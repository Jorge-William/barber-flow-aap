import './App.css'
import SidebarMenu from './components/sidebar-menu/sidebar-menu';
import { ProductPage } from './pages/product.page';

function App() {

  return (
    <>
      <SidebarMenu />
      <div className='app-body'>
        <ProductPage />
      </div>
    </>
  )
}

export default App
