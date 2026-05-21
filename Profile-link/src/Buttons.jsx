import Button from 'react-bootstrap/Button';
import './button.css'

function MyButtons(){
    return(

         <div className="d-grid gap-2 mt-3">
            <Button variant="secondary" className='git' size="lg">GitHub</Button>
            <Button variant="secondary" className='face' size="lg">Facebook</Button>
            <Button variant="secondary" className='linked'  size="lg">LinkedIn</Button>
            <Button variant="secondary" className='insta' size="lg">Instagram</Button>
            <Button variant="secondary" className='twitter' size="lg">Twitter</Button>
        </div>

    )
}

export default MyButtons;