
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';import 'bootstrap/dist/css/bootstrap.min.css';
import IconButton from '@mui/material/IconButton';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';



function Images(){
    return(
    <div className="d-flex gap-3 align-items-start">

        <div className="p-3 shadow rounded" style={{ width: "70%" }}>
            <h1>Dessert</h1>

                <Row className="g-4 mt-3">
                    <Col xs={12} md={4}>
                    <Image src= "/images/waffle.jpg" rounded className="w-100" />
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Waffle</p>
                    <b>Waffle with Berries</b>
                    <p className='text-danger'>$6.50</p>
                    </Col>

                    <Col xs={12} md={4}>
                    <Image src="/images/tiramisu.jpg" rounded className="w-100"/>
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Tiramisu</p>
                    <b>Classic tiramisu</b>
                    <p className='text-danger'>$5.50</p>

                    </Col>
                    <Col xs={12} md={4}>
                    <Image src="/images/meringue.jpg" rounded className="w-100" />
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>

                    <p className="text-muted">Meringue</p>
                    <b>Lemon Meringue Pie</b>
                    <p className='text-danger'>$5.00</p>
                    </Col>
                    </Row>



                   <Row className="g-4 mt-3">
                    <Col xs={12} md={4}>
                    <Image src= "/images/waffle.jpg" rounded className="w-100" />
                     <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Waffle</p>
                    <b>Waffle with Berries</b>
                    <p className='text-danger'>$6.50</p>
                    </Col>
                    <Col xs={12} md={4}>
                    <Image src="/images/tiramisu.jpg" rounded className="w-100" />
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Tiramisu</p>
                    <b>Classic tiramisu</b>
                    <p className='text-danger'>$5.50</p>

                    </Col>
                    <Col xs={12} md={4}>
                    <Image src="/images/meringue.jpg" rounded className="w-100" />
                     <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>

                    <p className="text-muted">Meringue</p>
                    <b>Lemon Meringue Pie</b>
                    <p className='text-danger'>$5.00</p>
                    </Col>
                    </Row>




                    <Row className="g-4 mt-3">
                    <Col xs={12} md={4}>
                    <Image src= "/images/waffle.jpg" rounded className="w-100" />
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Waffle</p>
                    <b>Waffle with Berries</b>
                    <p className='text-danger'>$6.50</p>
                    </Col>
                    <Col xs={12} md={4}>
                    <Image src="/images/tiramisu.jpg" rounded className="w-100" />
                    <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>
                    <p className="text-muted">Tiramisu</p>
                    <b>Classic tiramisu</b>
                    <p className='text-danger'>$5.50</p>

                    </Col>
                    <Col xs={12} md={4}>
                    <Image src="/images/meringue.jpg" rounded className="w-100" />
                     <IconButton color="primary" aria-label="add to shopping cart">
                    <AddShoppingCartIcon />
                    Add to cart
                    </IconButton>

                    <p className="text-muted">Meringue</p>
                    <b>Lemon Meringue Pie</b>
                    <p className='text-danger'>$5.00</p>
                    </Col>
                    </Row>
        
        
        </div>
        <div className="p-3 shadow rounded" style={{ width: "30%" }}>
            <h1 className='text-danger'>Your cart (0)</h1>
            <Image src='/images/add.svg' rounded className="w-100" />
            <p className='text-muted text-center' >Your added items will apear here</p>


        </div>
    </div>
    )
}

export default Images;