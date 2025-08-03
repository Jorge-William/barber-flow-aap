import { Button, Form } from "react-bootstrap";
import { CirclePlus, ChevronLeft, SquarePlus } from "lucide-react";
import { useState } from 'react'

export function ProductPage() {
  const [ showAddProduct, setShowAddProduct ] = useState( true );
  const [ isActive, setIsActive ] = useState( true ); // BEGIN: New state for active status
  const [ isStockAlertEnabled, setIsStockAlertEnabled ] = useState( false ); // BEGIN: New state for stock alert
  const [ productData, setProductData ] = useState<{ // BEGIN: New state for product data
    name: string;
    unit: string;
    description: string;
    quantity: number;
    category: string;
    sellingPrice: number;
    costPrice: number;
    riskStock: number;
  }>( {
    name: '',
    unit: '',
    description: '',
    quantity: 0,
    category: '',
    sellingPrice: 0,
    costPrice: 0,
    riskStock: 0,
  } ); // END: New state for product data

  const toggleAddProduct = () => {
    setShowAddProduct( prev => !prev );
  };

  const toggleActiveStatus = () => {
    setIsActive( prev => !prev ); // Toggle active status
  };

  const toggleStockAlert = () => {
    setIsStockAlertEnabled( prev => !prev ); // Toggle stock alert
  };

  const handleInputChange = ( e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement> ) => { // BEGIN: Handle input changes
    const { name, value } = e.target;
    setProductData( prev => ( {
      ...prev,
      [ name ]: value,
    } ) );
  }; // END: Handle input changes

  return (
    <main>
      {!showAddProduct &&
        <div className="flex-row d-flex justify-content-between">
          <div className="col-auto">
            <h2 className="lh-base">{showAddProduct ? 'Adicionar Produto' : 'Produtos'}</h2>
          </div>
          <div className="col-auto">
            <Button variant="dark" className="fw-light" onClick={toggleAddProduct}>
              <CirclePlus />{'  '}Adicionar Produto
            </Button>
          </div>
        </div>
      }
      {showAddProduct &&
        <div className="">
          <section className="flex-row d-flex justify-content-between">
            <div className="col-7">
              <div className="row d-flex">
                <div className="col-auto">
                  <Button onClick={toggleAddProduct} className="border solid secondary" variant="outline-dark"><ChevronLeft /></Button>
                </div>
                <div className="col-auto">
                  <h3 className="lh-base text-responsive">Adicionar Produto</h3>
                </div >
              </div>
            </div>
            <div className="col-auto">
              <div className="row d-flex g-2">
                <div className="col-auto"><Button variant="outline-secondary">Cancelar</Button></div>
                <div className="col-auto"><Button variant="dark">Publicar</Button></div>
              </div>
            </div>
          </section>
          <section className="d-flex flex-wrap gap-3 row-flex pt-3">
            <div className="p-4 flex-lg-fill border rounded-2">
              <h5 className="">
                Detalhe do Produto
              </h5>
              <form className="mt-4">
                <div className="row d-flex">
                  <div className="col-lg-8 mt-1 mb-3">
                    <Form.Label htmlFor="inputNomeProduto">Nome do Produto</Form.Label>
                    <Form.Control
                      type="text"
                      id="inputNomeProduto"
                      name="name" // BEGIN: Name for input
                      value={productData.name} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                    />
                  </div>
                  <div className="col-lg-4 mt-1 mb-3">
                    <Form.Label htmlFor="inputNomeProduto">Unidade</Form.Label>
                    <Form.Control
                      type="text"
                      id="inputNomeProduto"
                      name="unit" // BEGIN: Name for input
                      value={productData.unit} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                    />
                  </div>
                  <div className="col-lg-6 mt-1 mb-3">
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                      <Form.Label htmlFor="inputDescricao">Descrição</Form.Label>
                      <Form.Control
                        as="textarea"
                        id="inputDescricao"
                        name="description" // BEGIN: Name for input
                        value={productData.description} // BEGIN: Bind value to state
                        onChange={() => handleInputChange} // BEGIN: Handle input change
                      />
                    </Form.Group>
                  </div>
                  <div className="col-lg-3 mt-1 mb-3">
                    <Form.Label htmlFor="inputQuantidade">Quantidade</Form.Label>
                    <Form.Control
                      type="number"
                      id="inputQuantidade"
                      name="quantity" // BEGIN: Name for input
                      value={productData.quantity} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                    />
                  </div>
                  <div className="col-lg-3   mt-1 mb-3">
                    <Form.Label htmlFor="inputQuantidade">Categoria</Form.Label>
                    <div className="row-flex d-flex gap-2">
                      <Form.Select
                        aria-label="Default select example"
                        name="category" // BEGIN: Name for select
                        value={productData.category} // BEGIN: Bind value to state
                        onChange={handleInputChange} // BEGIN: Handle input change
                      >
                        <option>Selecione uma categoria</option>
                        <option value="1">Refrigerante</option>
                        <option value="2">Doces</option>
                        <option value="3">Cerveja</option>
                      </Form.Select>
                      <Button variant="outline-dark border solid secondary"><SquarePlus /></Button>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-12 mt-1 mb-3">
                    <Form.Label htmlFor="inputValor">Preço de venda</Form.Label>
                    <Form.Control
                      type="number"
                      id="inputValor"
                      name="sellingPrice" // BEGIN: Name for input
                      value={productData.sellingPrice} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                    />
                  </div>
                  <div className="col-lg-3 col-sm-12 mt-1 mb-3">
                    <Form.Label htmlFor="inputCusto">Preço de custo</Form.Label>
                    <Form.Control
                      type="number"
                      id="inputCusto"
                      name="costPrice" // BEGIN: Name for input
                      value={productData.costPrice} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                    />
                  </div>
                  <div className="col-sm-6 col-md-4 col-xl-2 mt-1 mb-3">
                    <Form.Label htmlFor="custom-switch">Status</Form.Label>
                    <Form.Check // prettier-ignore
                      type="switch"
                      id="custom-switch"
                      label={isActive ? "Ativo" : "Inativo"} // BEGIN: Dynamic label based on state
                      checked={isActive}
                      onChange={toggleActiveStatus} // Toggle active status on change
                    />
                  </div>
                  <div className="col-sm-6 col-md-4 col-xl-2 mt-1 mb-3">
                    <Form.Label htmlFor="custom-switch">Alerta de estoque</Form.Label>
                    <Form.Check // prettier-ignore
                      type="switch"
                      id="custom-switch-alert"
                      label={isStockAlertEnabled ? "Ativo" : "Inativo"} // BEGIN: Dynamic label based on state
                      checked={isStockAlertEnabled}
                      onChange={toggleStockAlert} // Toggle stock alert on change
                    />
                  </div>
                  <div className="col-lg-2 col-sm-12 col-md-4 col-xl-2 mt-1 mb-3">
                    <Form.Label htmlFor="inputCusto">Estoque de risco</Form.Label>
                    <Form.Control
                      type="number"
                      id="inputCusto"
                      name="riskStock" // BEGIN: Name for input
                      value={productData.riskStock} // BEGIN: Bind value to state
                      onChange={() => handleInputChange} // BEGIN: Handle input change
                      disabled={!isStockAlertEnabled} // BEGIN: Disable input based on stock alert
                    />
                  </div>
                </div>
              </form>
            </div>
            {/* Remaining code unchanged */}
            {/* ------------------------------------------FIM---------------------------------------------- */}
            {/* -----------------------------------------Upload---------------------------------------------- */}
            <div className="col-sm-12 col-lg-12 col-md-12 border rounded-2 p-4">
              <h5>
                Imagem do produto
              </h5>
              <div className="mt-4">
                <Form.Group className="mb-3" controlId="formFile">
                  <Form.Label>Escolha uma imagem</Form.Label>
                  <Form.Control type="file" accept="image/*" />
                </Form.Group>
              </div>
            </div>
          </section>
        </div>
      }
    </main>
  )
}