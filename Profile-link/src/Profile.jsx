import Image from 'react-bootstrap/Image';
import img1 from './assets/avatar.jpeg'
import Button from 'react-bootstrap/Button';
import MyButton from './Buttons.jsx'
import Form from 'react-bootstrap/Form';import 'bootstrap/dist/css/bootstrap.min.css';
import IconButton from '@mui/material/IconButton';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import MyButtons from './Buttons.jsx';
console.log(img1);
function Profile({name,address,title}){
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary">
            <div className="p-3 shadow rounded bg-dark text-white" style={{ width: "300px" }}>
            <img src={img1} className="w-50 rounded-circle  d-block mx-auto" alt="test" /> 
           <h2 className='text-center'>{name}</h2>
            <b className='text-warning d-block text-center'>{address}</b>
                
            <p className='text-center'>"{title}"</p>
            <MyButtons />
          

        </div>
        </div>


    )
}

export default Profile;
