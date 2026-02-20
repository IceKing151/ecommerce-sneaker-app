
import canvas from '../images/image-product-1.jpg';
import canvas1t from '../images/image-product-1-thumbnail.jpg';
import canvas2t from '../images/image-product-2-thumbnail.jpg';
import canvas3t from '../images/image-product-3-thumbnail.jpg';
import canvas4t from '../images/image-product-4-thumbnail.jpg';
import './styles.css';

const Modal = ({ onClose }) => {
  return (
  <>
    <div className="modal-overlay">
      <div className="modal-content">
       <em> <button className="close-btn" onClick={onClose}>×</button> </em>

        <img src={canvas} alt="product" className="canvas1" />

        <div className="thumbnail-flex">
          <em><img src={canvas1t} className="canvas-thumbnail" alt="thumb1" /></em>
          <em><img src={canvas2t} className="canvas-thumbnail" alt="thumb2" /></em>
          <em><img src={canvas3t} className="canvas-thumbnail" alt="thumb3" /></em>
          <em><img src={canvas4t} className="canvas-thumbnail" alt="thumb4" /></em>
        </div>
      </div>
    </div>
</>
)
}

export default Modal;