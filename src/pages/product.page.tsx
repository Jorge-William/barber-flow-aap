import { Button } from "react-bootstrap";
import { CirclePlus, ChevronLeft } from "lucide-react";
import { useState } from 'react'

export function ProductPage() {
  const [ showAddProduct, setShowAddProduct ] = useState( true )

  const toggleAddProduct = () => {
    setShowAddProduct( prev => !prev );
  };

  return (
    <main>
      {!showAddProduct &&
        <div className="row flex justify-content-between ">
          <div className="col-auto">
            <h2 className="lh-base">{showAddProduct ? 'Adicionar Produto' : 'Produtos'}</h2> {/* Updated to toggle title */}
          </div>
          <div className="col-auto">
            <Button variant="dark" className="fw-light" onClick={toggleAddProduct}>
              <CirclePlus />{'  '}Adicionar Produto
            </Button>
          </div>
        </div>
      }
      {showAddProduct &&
        <div className="row flex justify-content-between">
          <div className="col-auto">
            <div className="row flex g-3">
              <div className="col-auto">
                <Button onClick={toggleAddProduct} className="border solid secondary" variant="outline-dark"><ChevronLeft /></Button>
              </div>
              <div className="col-auto">
                <h3 className="lh-base">Adicionar Produto</h3>
              </div >
            </div>
          </div>
          <div className="col-auto">
            <div className="row flex g-2">
              <div className="col-auto"><Button variant="outline-secondary">Cancelar</Button></div>
              <div className="col-auto"><Button variant="dark">Publicar</Button></div>
            </div>
          </div>
        </div>
      }
    </main>
  )
}